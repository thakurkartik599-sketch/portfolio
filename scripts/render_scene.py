"""Blender 5.3 Cycles (OptiX RTX 3050) — 'Empty Plate -> The One-Pull Cut -> Served'.

Fixes all geometry & shader craft details for photorealistic fine-dining quality:
- Crisp flat-beveled hirazukuri salmon slabs (NO pillowy subdiv sausages!)
- Deep vibrant Atlantic salmon coral shader with naturally spaced soft white fat striations
- Zero overlaps/collisions between hinoki board, Bizen stoneware plate, shoyu dish & sashimi
- Clean high-res sculpted serrated emerald shiso leaf (zero stem hole)
- Coarsely textured freshly grated wasabi mound & subtle realistic ikura pearls
- Dedicated plate_served.png matching the Hero camera angle for the Empty -> Served finale!

Usage:
  --preview-shots : renders shot_cut.png + shot_end.png + plate_served.png for fast QA
  (default)       : renders plate_served.png (1600x900) + 48 smooth hiki-kiri frames (1152x648)
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector

OUT_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\scripts\blender_out")
FRAMES_DIR = OUT_DIR / "frames"
OUT_DIR.mkdir(parents=True, exist_ok=True)
FRAMES_DIR.mkdir(parents=True, exist_ok=True)

PREVIEW_SHOTS = "--preview-shots" in sys.argv
NUM_FRAMES = 48
SERVED_SAMPLES = 48 if PREVIEW_SHOTS else 80
FRAME_SAMPLES = 24 if PREVIEW_SHOTS else 28


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def setup_render(width: int, height: int, samples: int) -> None:
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "GPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.025
    scene.cycles.use_denoising = True
    try:
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
    except Exception:
        pass
    scene.cycles.max_bounces = 6
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 6
    scene.cycles.transparent_max_bounces = 4

    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"
    prefs.refresh_devices()
    found_optix = False
    for d in prefs.devices:
        if d.type == "OPTIX":
            d.use = True
            found_optix = True
        elif d.type == "CUDA" and not found_optix:
            d.use = True
        else:
            d.use = False

    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = 0.08


def smoothstep(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def build_materials() -> dict[str, bpy.types.Material]:
    mats: dict[str, bpy.types.Material] = {}

    # 1. Charred yakisugi cedar counter
    m = bpy.data.materials.new("YakisugiCedar")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1.6, 15.0, 1.0)
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 9.0
    noise.inputs["Detail"].default_value = 10.0
    noise.inputs["Roughness"].default_value = 0.65
    noise.inputs["Distortion"].default_value = 1.15
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.014, 0.012, 0.010, 1.0)
    ramp.color_ramp.elements[1].position = 0.80
    ramp.color_ramp.elements[1].color = (0.044, 0.035, 0.028, 1.0)
    rough = nt.nodes.new("ShaderNodeMapRange")
    rough.inputs["To Min"].default_value = 0.50
    rough.inputs["To Max"].default_value = 0.82
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.16
    bump.inputs["Distance"].default_value = 0.008
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(noise.outputs["Fac"], rough.inputs["Value"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(rough.outputs["Result"], bsdf.inputs["Roughness"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["cedar"] = m

    # 2. Warm pale quarter-sawn hinoki manaita cutting board (visible wood grain!)
    m = bpy.data.materials.new("HinokiBoard")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1.2, 16.0, 2.0)
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "Y"
    wave.inputs["Scale"].default_value = 3.2
    wave.inputs["Distortion"].default_value = 2.6
    wave.inputs["Detail"].default_value = 5.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.18
    ramp.color_ramp.elements[0].color = (0.24, 0.16, 0.095, 1.0)
    ramp.color_ramp.elements[1].position = 0.85
    ramp.color_ramp.elements[1].color = (0.44, 0.31, 0.185, 1.0)
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.08
    bump.inputs["Distance"].default_value = 0.004
    bsdf.inputs["Roughness"].default_value = 0.48
    bsdf.inputs["Coat Weight"].default_value = 0.06
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["board"] = m

    # 3. Authentic vibrant Atlantic salmon sashimi (rich coral orange + 3-4 soft spaced fat bands!)
    m = bpy.data.materials.new("SalmonSashimi")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = (0.14, 0.42, 0.25)
    mp.inputs["Scale"].default_value = (1.55, 2.8, 1.85)
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "X"
    wave.wave_profile = "SIN"
    wave.inputs["Scale"].default_value = 2.05
    wave.inputs["Distortion"].default_value = 1.6
    wave.inputs["Detail"].default_value = 2.0
    wave.inputs["Detail Scale"].default_value = 1.4

    # Rich deep coral-orange flesh with delicate thin pearly-peach fat lines (no dense zebra stripes!)
    cr = nt.nodes.new("ShaderNodeValToRGB")
    e0 = cr.color_ramp.elements[0]
    e0.position = 0.0
    e0.color = (0.58, 0.125, 0.042, 1.0)
    e1 = cr.color_ramp.elements[1]
    e1.position = 0.84
    e1.color = (0.80, 0.225, 0.082, 1.0)
    e2 = cr.color_ramp.elements.new(0.925)
    e2.color = (0.94, 0.72, 0.60, 1.0)
    e3 = cr.color_ramp.elements.new(0.975)
    e3.color = (0.96, 0.84, 0.76, 1.0)

    n_wet = nt.nodes.new("ShaderNodeTexNoise")
    n_wet.inputs["Scale"].default_value = 26.0
    n_wet.inputs["Detail"].default_value = 4.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.05
    bump.inputs["Distance"].default_value = 0.002

    bsdf.inputs["Roughness"].default_value = 0.22
    bsdf.inputs["Specular IOR Level"].default_value = 0.56
    bsdf.inputs["Coat Weight"].default_value = 0.58
    bsdf.inputs["Coat Roughness"].default_value = 0.10
    bsdf.inputs["Subsurface Weight"].default_value = 0.28
    bsdf.inputs["Subsurface Scale"].default_value = 0.025

    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], cr.inputs["Fac"])
    nt.links.new(cr.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tc.outputs["Object"], n_wet.inputs["Vector"])
    nt.links.new(n_wet.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["salmon"] = m

    # 4. Velvety deep emerald shiso leaf
    m = bpy.data.materials.new("ShisoLeaf")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 16.0
    noise.inputs["Detail"].default_value = 6.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.025, 0.115, 0.028, 1.0)
    ramp.color_ramp.elements[1].color = (0.075, 0.22, 0.048, 1.0)
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.20
    bump.inputs["Distance"].default_value = 0.004
    bsdf.inputs["Roughness"].default_value = 0.46
    bsdf.inputs["Subsurface Weight"].default_value = 0.24
    bsdf.inputs["Subsurface Scale"].default_value = 0.012
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["shiso"] = m

    # 5. Coarsely grated fresh wasabi mound
    m = bpy.data.materials.new("Wasabi")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 110.0
    noise.inputs["Detail"].default_value = 12.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.19, 0.30, 0.08, 1.0)
    ramp.color_ramp.elements[1].color = (0.31, 0.44, 0.14, 1.0)
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.55
    bump.inputs["Distance"].default_value = 0.008
    bsdf.inputs["Roughness"].default_value = 0.62
    bsdf.inputs["Subsurface Weight"].default_value = 0.14
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["wasabi"] = m

    # 6. Translucent glistening amber-red ikura pearls
    m = bpy.data.materials.new("IkuraPearl")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.90, 0.15, 0.015, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.04
    bsdf.inputs["Transmission Weight"].default_value = 0.78
    bsdf.inputs["IOR"].default_value = 1.44
    bsdf.inputs["Coat Weight"].default_value = 1.0
    bsdf.inputs["Coat Roughness"].default_value = 0.02
    bsdf.inputs["Emission Color"].default_value = (0.85, 0.12, 0.01, 1.0)
    bsdf.inputs["Emission Strength"].default_value = 0.12
    mats["ikura"] = m

    # 7. Matte speckled Bizen stoneware
    m = bpy.data.materials.new("BizenStoneware")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n_base = nt.nodes.new("ShaderNodeTexNoise")
    n_base.inputs["Scale"].default_value = 6.8
    n_base.inputs["Detail"].default_value = 8.0
    n_speck = nt.nodes.new("ShaderNodeTexVoronoi")
    n_speck.inputs["Scale"].default_value = 115.0
    r_base = nt.nodes.new("ShaderNodeValToRGB")
    r_base.color_ramp.elements[0].position = 0.25
    r_base.color_ramp.elements[0].color = (0.044, 0.040, 0.036, 1.0)
    r_base.color_ramp.elements[1].position = 0.78
    r_base.color_ramp.elements[1].color = (0.102, 0.089, 0.077, 1.0)
    r_speck = nt.nodes.new("ShaderNodeValToRGB")
    r_speck.color_ramp.elements[0].position = 0.0
    r_speck.color_ramp.elements[0].color = (0.28, 0.22, 0.16, 1.0)
    r_speck.color_ramp.elements[1].position = 0.18
    r_speck.color_ramp.elements[1].color = (0.0, 0.0, 0.0, 1.0)
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "ADD"
    mix.inputs["Factor"].default_value = 0.35
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.09
    bump.inputs["Distance"].default_value = 0.004
    bsdf.inputs["Roughness"].default_value = 0.48
    bsdf.inputs["Coat Weight"].default_value = 0.12
    bsdf.inputs["Coat Roughness"].default_value = 0.35
    nt.links.new(tc.outputs["Object"], n_base.inputs["Vector"])
    nt.links.new(tc.outputs["Object"], n_speck.inputs["Vector"])
    nt.links.new(n_base.outputs["Fac"], r_base.inputs["Fac"])
    nt.links.new(n_speck.outputs["Distance"], r_speck.inputs["Fac"])
    nt.links.new(r_base.outputs["Color"], mix.inputs[6])
    nt.links.new(r_speck.outputs["Color"], mix.inputs[7])
    nt.links.new(mix.outputs[2], bsdf.inputs["Base Color"])
    nt.links.new(n_base.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["stoneware"] = m

    # 8. Vermilion hanko ceramic rim
    m = bpy.data.materials.new("HankoGlaze")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.50, 0.105, 0.055, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.24
    bsdf.inputs["Coat Weight"].default_value = 0.48
    mats["vermilion"] = m

    # 9. Glossy soy/nikiri liquid
    m = bpy.data.materials.new("TareLiquid")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.04, 0.015, 0.007, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.025
    bsdf.inputs["Coat Weight"].default_value = 1.0
    bsdf.inputs["Coat Roughness"].default_value = 0.02
    mats["tare"] = m

    # 10. Kasumi / Damascus forged steel blade
    m = bpy.data.materials.new("DamascusSteel")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (12.0, 2.5, 4.0)
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.inputs["Scale"].default_value = 5.5
    wave.inputs["Distortion"].default_value = 7.5
    wave.inputs["Detail"].default_value = 6.0
    col_r = nt.nodes.new("ShaderNodeValToRGB")
    col_r.color_ramp.elements[0].position = 0.18
    col_r.color_ramp.elements[0].color = (0.34, 0.34, 0.36, 1.0)
    col_r.color_ramp.elements[1].position = 0.85
    col_r.color_ramp.elements[1].color = (0.82, 0.80, 0.76, 1.0)
    rough_r = nt.nodes.new("ShaderNodeMapRange")
    rough_r.inputs["To Min"].default_value = 0.08
    rough_r.inputs["To Max"].default_value = 0.22
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.03
    bump.inputs["Distance"].default_value = 0.002
    bsdf.inputs["Metallic"].default_value = 1.0
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], col_r.inputs["Fac"])
    nt.links.new(wave.outputs["Fac"], rough_r.inputs["Value"])
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(col_r.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(rough_r.outputs["Result"], bsdf.inputs["Roughness"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["steel"] = m

    # 11. Mirror-honed cutting edge bevel
    m = bpy.data.materials.new("HonedEdge")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.94, 0.92, 0.88, 1.0)
    bsdf.inputs["Metallic"].default_value = 1.0
    bsdf.inputs["Roughness"].default_value = 0.045
    mats["edge"] = m

    m = bpy.data.materials.new("BuffaloHorn")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.025, 0.022, 0.020, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.22
    bsdf.inputs["Coat Weight"].default_value = 0.35
    mats["horn"] = m

    m = bpy.data.materials.new("AgedBrass")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.78, 0.58, 0.31, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.95
    bsdf.inputs["Roughness"].default_value = 0.20
    mats["brass"] = m

    m = bpy.data.materials.new("SmokedWalnut")
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (12.0, 2.0, 2.0)
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = 7.0
    n.inputs["Detail"].default_value = 8.0
    n.inputs["Distortion"].default_value = 0.9
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.elements[0].color = (0.085, 0.052, 0.032, 1.0)
    r.color_ramp.elements[1].color = (0.21, 0.13, 0.075, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.44
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
    nt.links.new(n.outputs["Fac"], r.inputs["Fac"])
    nt.links.new(r.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mats["walnut"] = m

    m = bpy.data.materials.new("HinokiChopstick")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.60, 0.45, 0.27, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.48
    mats["hinoki"] = m

    m = bpy.data.materials.new("SumiBackdrop")
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.015, 0.014, 0.012, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.95
    mats["backdrop"] = m

    return mats


def create_lathe_object(name: str, profile: list[tuple[float, float]], segs: int = 128) -> bpy.types.Object:
    mesh = bpy.data.meshes.new(name)
    verts, faces = [], []
    n = len(profile)
    for i in range(segs):
        ang = 2.0 * math.pi * i / segs
        ca, sa = math.cos(ang), math.sin(ang)
        for r, z in profile:
            verts.append((r * ca, r * sa, z))
    for i in range(segs):
        ni = (i + 1) % segs
        for j in range(n - 1):
            a = i * n + j
            b = ni * n + j
            faces.append((a, b, b + 1, a + 1))
    mesh.from_pydata(verts, [], faces)
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def create_sashimi_slab(
    name: str, width_x: float, depth_y: float, height_z: float, mat: bpy.types.Material, slant: float = 0.16
) -> bpy.types.Object:
    """Crisp flat-sided beveled hirazukuri sashimi slab (sharp knife-cut walls, subtly domed loin back!)."""
    nx, ny, nz = 4, 16, 6
    verts, faces = [], []
    hx, hy, hz = width_x * 0.5, depth_y * 0.5, height_z * 0.5

    # Build a crisp rectangular box via bmesh bevel for razor-clean knife edges
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (width_x, depth_y, height_z)
    bpy.ops.object.transform_apply(scale=True)

    # Gentle organic arch on top loin surface + crisp slant on cut faces
    bev = obj.modifiers.new("Bevel", "BEVEL")
    bev.width = min(0.011, width_x * 0.12)
    bev.segments = 3
    bev.limit_method = "ANGLE"
    bpy.ops.object.modifier_apply(modifier="Bevel")

    for v in obj.data.vertices:
        t_y = v.co.y / max(hy, 0.01)
        if v.co.z > 0:
            # Natural rounded loin back (tapers softly near ends)
            v.co.z += 0.022 * (1.0 - min(t_y * t_y, 1.0))
        else:
            # Keep bottom flat on board/plate
            v.co.z = -hz
        v.co.x += (v.co.z + hz) * slant
    for p in obj.data.polygons:
        p.use_smooth = True
    obj.data.update()
    obj.data.materials.append(mat)
    return obj


def create_shiso_leaf(name: str, loc: tuple[float, float, float], rot_z: float, scale: float, mat: bpy.types.Material) -> bpy.types.Object:
    """Clean solid emerald shiso leaf with delicate ruffled margin and NO stem hole."""
    mesh = bpy.data.meshes.new(name)
    rings = 10
    segs = 40
    verts, faces = [], []
    # Center vertex (index 0) prevents any pinch/hole!
    verts.append((0.0, 0.0, 0.010))
    for r in range(1, rings + 1):
        u = r / rings
        for s in range(segs):
            ang = 2.0 * math.pi * s / segs
            # Classic pointed broad-leaf shiso contour with gentle serration
            serr = 1.0 + 0.065 * math.sin(ang * 16.0) * (u ** 0.85)
            rx = math.sin(ang) * (0.29 * (1.0 - 0.18 * math.cos(ang))) * u * serr * scale
            ry = (math.cos(ang) * 0.36 + 0.06 * (1.0 - abs(math.sin(ang)))) * u * serr * scale
            rz = (0.010 + 0.032 * (u ** 1.3) + 0.014 * abs(rx) * 2.4 + 0.010 * math.sin(ry * 9.0))
            verts.append((rx, ry, rz))
    # Inner fan
    for s in range(segs):
        ns = (s + 1) % segs
        faces.append((0, 1 + s, 1 + ns))
    # Outer quads
    for r in range(rings - 1):
        b0 = 1 + r * segs
        b1 = 1 + (r + 1) * segs
        for s in range(segs):
            ns = (s + 1) % segs
            faces.append((b0 + s, b1 + s, b1 + ns, b0 + ns))
    mesh.from_pydata(verts, [], faces)
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = (math.radians(4), math.radians(-3), math.radians(rot_z))
    solid = obj.modifiers.new("Solid", "SOLIDIFY")
    solid.thickness = 0.006
    obj.data.materials.append(mat)
    return obj


def build_counter_and_board(mats: dict[str, bpy.types.Material]) -> float:
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, -0.18))
    slab = bpy.context.active_object
    slab.name = "YakisugiCounter"
    slab.scale = (11.5, 6.8, 0.36)
    bpy.ops.object.transform_apply(scale=True)
    bev = slab.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.018
    bev.segments = 4
    slab.data.materials.append(mats["cedar"])

    bpy.ops.mesh.primitive_plane_add(size=40.0, location=(0.0, 0.0, -0.36))
    floor = bpy.context.active_object
    floor.data.materials.append(mats["backdrop"])

    # Hinoki cutting board in foreground (y spans -1.34 to -0.02 — CLEAR of plate starting at y = +0.10!)
    board_h = 0.13
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.28, -0.68, board_h * 0.5))
    board = bpy.context.active_object
    board.name = "HinokiCuttingBoard"
    board.scale = (2.60, 1.32, board_h)
    bpy.ops.object.transform_apply(scale=True)
    bev = board.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.016
    bev.segments = 4
    board.data.materials.append(mats["board"])
    return board_h


def build_salmon_and_garnish(mats: dict[str, bpy.types.Material], board_z: float) -> tuple[bpy.types.Object, Vector]:
    # Remaining salmon saku block on right half of board (x spans ~0.34..1.28)
    saku = create_sashimi_slab("SalmonSakuMain", 0.94, 0.52, 0.22, mats["salmon"], slant=0.14)
    saku.location = (0.81, -0.64, board_z + 0.11)

    # 4 crisp resting hirazukuri sashimi slices fanned gently left of the cut seam
    for i in range(4):
        sl = create_sashimi_slab(f"SalmonSlice_{i}", 0.125, 0.51, 0.215, mats["salmon"], slant=0.16)
        sl.location = (-0.42 + i * 0.152, -0.65 + i * 0.008, board_z + 0.088)
        sl.rotation_euler = (0.0, math.radians(-28), math.radians(2 - i * 0.8))

    # Live animated 5th slice — starts crisp & flush right against the main saku cut face
    cut_seam_x = 0.275
    live = create_sashimi_slab("SalmonSliceLive", 0.130, 0.515, 0.22, mats["salmon"], slant=0.15)
    live.location = (cut_seam_x + 0.068, -0.645, board_z + 0.11)
    live.rotation_euler = (0.0, math.radians(-1.0), 0.0)

    # Clean emerald shiso leaf beside fanned sashimi on board
    create_shiso_leaf("ShisoBoard", (-0.68, -0.50, board_z + 0.006), 38, 0.96, mats["shiso"])

    # Coarsely grated fresh wasabi quenelle
    bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=20, radius=0.088, location=(-0.56, -0.94, board_z + 0.036))
    wasabi = bpy.context.active_object
    wasabi.name = "WasabiMound"
    wasabi.scale = (1.12, 0.88, 0.56)
    bpy.ops.object.transform_apply(scale=True)
    for v in wasabi.data.vertices:
        v.co.z = max(v.co.z, board_z + 0.001 - wasabi.location.z)
        v.co.z += 0.011 * math.sin(v.co.x * 46.0) * math.cos(v.co.y * 42.0)
    wasabi.data.update()
    for p in wasabi.data.polygons:
        p.use_smooth = True
    wasabi.data.materials.append(mats["wasabi"])

    # Cluster of glistening ikura pearls on cutting board
    pearl_coords = [
        (-0.42, -0.92, 0.029),
        (-0.36, -0.96, 0.027),
        (-0.44, -0.98, 0.026),
        (-0.38, -0.88, 0.025),
        (-0.32, -0.91, 0.028),
    ]
    for idx, (px, py, r) in enumerate(pearl_coords):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=r, location=(px, py, board_z + r * 0.88))
        p_obj = bpy.context.active_object
        for p in p_obj.data.polygons:
            p.use_smooth = True
        p_obj.data.materials.append(mats["ikura"])

    return live, Vector((cut_seam_x, -0.645, board_z))


def build_served_plate(mats: dict[str, bpy.types.Material]) -> None:
    """Bizen stoneware plate cleanly behind cutting board (ZERO overlap!), fully plated & served."""
    px, py = 0.72, 1.18  # plate edge starts at y = 1.18 - 1.06 = +0.12 (board ends at -0.02!)
    plate_profile = [
        (0.002, 0.042),
        (0.28, 0.043),
        (0.50, 0.046),
        (0.66, 0.056),
        (0.80, 0.075),
        (0.92, 0.106),
        (1.01, 0.148),
        (1.05, 0.195),
        (1.07, 0.236),
        (1.08, 0.250),
        (1.06, 0.256),
        (1.02, 0.242),
        (0.96, 0.188),
        (0.84, 0.115),
        (0.66, 0.052),
        (0.58, 0.000),
        (0.52, 0.000),
        (0.50, 0.020),
        (0.002, 0.020),
    ]
    plate = create_lathe_object("MainStonewarePlate", plate_profile, segs=128)
    plate.location = (px, py, 0.0)
    plate.data.materials.append(mats["stoneware"])

    # Shiso leaf + 5 crisp fanned sashimi cuts + wasabi + ikura cleanly INSIDE plate!
    create_shiso_leaf("ShisoPlate", (px - 0.34, py + 0.06, 0.054), -24, 1.12, mats["shiso"])
    for i in range(5):
        sl = create_sashimi_slab(f"PlatedSalmon_{i}", 0.135, 0.56, 0.14, mats["salmon"], slant=0.14)
        sl.location = (px - 0.36 + i * 0.150, py - 0.04 + i * 0.015, 0.098)
        sl.rotation_euler = (math.radians(3), math.radians(-22), math.radians(-12 + i * 4))

    for idx, (ox, oy, r) in enumerate([(-0.18, -0.34, 0.032), (-0.10, -0.37, 0.030), (-0.04, -0.30, 0.031), (-0.12, -0.27, 0.028)]):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=r, location=(px + ox, py + oy, 0.048 + r))
        p_obj = bpy.context.active_object
        for p in p_obj.data.polygons:
            p.use_smooth = True
        p_obj.data.materials.append(mats["ikura"])

    # Small tare/shoyu dish seated cleanly on the right of the plate (ZERO fish intersection!)
    shoyu_x, shoyu_y = px + 0.62, py + 0.12
    shoyu_profile = [
        (0.002, 0.058),
        (0.20, 0.060),
        (0.27, 0.092),
        (0.31, 0.145),
        (0.32, 0.160),
        (0.305, 0.164),
        (0.288, 0.148),
        (0.245, 0.090),
        (0.18, 0.040),
        (0.002, 0.040),
    ]
    shoyu = create_lathe_object("ShoyuDish", shoyu_profile, segs=80)
    shoyu.location = (shoyu_x, shoyu_y, 0.020)
    shoyu.data.materials.append(mats["stoneware"])

    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.268, depth=0.012, location=(shoyu_x, shoyu_y, 0.122))
    liq = bpy.context.active_object
    liq.data.materials.append(mats["tare"])

    # Vermilion-rimmed ochoko sake cup anchored upper-right
    cup_profile = [
        (0.002, 0.032),
        (0.18, 0.035),
        (0.23, 0.085),
        (0.255, 0.24),
        (0.268, 0.36),
        (0.262, 0.395),
        (0.246, 0.398),
        (0.236, 0.36),
        (0.215, 0.22),
        (0.175, 0.055),
        (0.165, 0.000),
        (0.125, 0.000),
        (0.120, 0.018),
        (0.002, 0.018),
    ]
    cup = create_lathe_object("OchokoCup", cup_profile, segs=72)
    cup.location = (2.15, 1.48, 0.0)
    cup.data.materials.append(mats["stoneware"])
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.255, minor_radius=0.013, major_segments=72, minor_segments=16, location=(2.15, 1.48, 0.392)
    )
    rim = bpy.context.active_object
    rim.data.materials.append(mats["vermilion"])

    # Chopsticks cleanly placed beside plate
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(2.26, -0.35, 0.040))
    rest = bpy.context.active_object
    rest.scale = (0.14, 0.42, 0.080)
    rest.rotation_euler = (0.0, 0.0, math.radians(-12))
    bpy.ops.object.transform_apply(scale=True)
    bev = rest.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.022
    bev.segments = 5
    rest.data.materials.append(mats["stoneware"])

    for i, dx in enumerate((-0.045, 0.045)):
        bpy.ops.mesh.primitive_cone_add(
            vertices=12,
            radius1=0.021,
            radius2=0.0085,
            depth=1.80,
            location=(2.22 + dx, 0.08, 0.098),
            rotation=(math.radians(-90), 0.0, math.radians(-12)),
        )
        stick = bpy.context.active_object
        stick.data.materials.append(mats["hinoki"])


def build_yanagiba(mats: dict[str, bpy.types.Material]) -> bpy.types.Object:
    parent = bpy.data.objects.new("YanagibaAssembly", None)
    bpy.context.collection.objects.link(parent)

    length_segs = 48
    blade_len = 1.92
    verts, faces = [], []
    for i in range(length_segs + 1):
        t = i / length_segs
        x = -0.85 + t * blade_len
        spine_z = 0.135 * (1.0 - 0.16 * (t ** 2.2))
        edge_z = -0.048 + 0.180 * (max(0.0, (t - 0.56) / 0.44) ** 1.85)
        edge_z = min(edge_z, spine_z - 0.006) if t < 1.0 else spine_z - 0.002
        half_thick = 0.014 * (1.0 - 0.62 * t)
        shinogi_z = spine_z * 0.44 + edge_z * 0.56
        verts.extend([
            (x, -half_thick, spine_z),
            (x, half_thick, spine_z),
            (x, -half_thick * 0.92, shinogi_z),
            (x, 0.0, edge_z),
        ])
    for i in range(length_segs):
        a = i * 4
        b = (i + 1) * 4
        faces.append((a + 0, b + 0, b + 2, a + 2))
        faces.append((a + 2, b + 2, b + 3, a + 3))
        faces.append((a + 1, a + 3, b + 3, b + 1))
        faces.append((a + 0, a + 1, b + 1, b + 0))
    faces.append((0, 2, 3, 1))
    e = length_segs * 4
    faces.append((e + 0, e + 1, e + 3, e + 2))

    bmesh = bpy.data.meshes.new("YanagibaBlade")
    bmesh.from_pydata(verts, [], faces)
    for p in bmesh.polygons:
        p.use_smooth = True
    blade = bpy.data.objects.new("YanagibaBlade", bmesh)
    bpy.context.collection.objects.link(blade)
    blade.parent = parent
    blade.data.materials.append(mats["steel"])
    blade.data.materials.append(mats["edge"])
    for idx, p in enumerate(blade.data.polygons):
        if idx < length_segs * 4 and idx % 4 == 1:
            p.material_index = 1

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.91, 0.0, 0.048))
    tang = bpy.context.active_object
    tang.scale = (0.14, 0.022, 0.095)
    tang.parent = parent
    tang.data.materials.append(mats["steel"])

    def add_oct_segment(name: str, x_center: float, length: float, radius: float, mat: bpy.types.Material, bevel_w: float):
        mesh = bpy.data.meshes.new(name)
        segs = 8
        vlist, flist = [], []
        ry = radius * 0.72
        rz = radius
        for sx in (-length * 0.5, length * 0.5):
            for k in range(segs):
                ang = (2.0 * math.pi * k / segs) + (math.pi / segs)
                vlist.append((x_center + sx, ry * math.cos(ang), 0.048 + rz * math.sin(ang)))
        for k in range(segs):
            nk = (k + 1) % segs
            flist.append((k, nk, segs + nk, segs + k))
        flist.append(tuple(range(segs - 1, -1, -1)))
        flist.append(tuple(range(segs, 2 * segs)))
        mesh.from_pydata(vlist, [], flist)
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        bev = obj.modifiers.new("Bevel", "BEVEL")
        bev.width = bevel_w
        bev.segments = 2
        obj.parent = parent
        obj.data.materials.append(mat)
        return obj

    add_oct_segment("YanagibaBrass", -0.99, 0.028, 0.092, mats["brass"], 0.002)
    add_oct_segment("YanagibaFerrule", -1.10, 0.195, 0.094, mats["horn"], 0.005)
    add_oct_segment("YanagibaHandle", -1.64, 0.88, 0.100, mats["walnut"], 0.007)
    return parent


def setup_world_and_lights() -> None:
    scene = bpy.context.scene
    world = bpy.data.worlds.new("SumiWorld")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.014, 0.013, 0.012, 1.0)
    bg.inputs["Strength"].default_value = 0.34

    def add_area(name, loc, target, energy, size, color, size_y=None):
        ldata = bpy.data.lights.new(name, type="AREA")
        ldata.energy = energy
        if size_y is not None:
            ldata.shape = "RECTANGLE"
            ldata.size = size
            ldata.size_y = size_y
        else:
            ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name, ldata)
        bpy.context.collection.objects.link(lobj)
        lobj.location = loc
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        return lobj

    add_area("KeyLight", (-2.2, -2.5, 3.0), (0.50, 0.10, 0.22), 205.0, 2.4, (1.0, 0.94, 0.87))
    add_area("RimEmber", (3.6, 2.8, 1.65), (0.60, 0.20, 0.20), 250.0, 1.5, (1.0, 0.58, 0.36))
    add_area("CoolFill", (-3.8, 1.4, 1.6), (0.5, 0.0, 0.16), 44.0, 3.0, (0.72, 0.80, 0.92))
    add_area("BladeStrip", (0.35, -1.65, 2.35), (0.28, -0.45, 0.26), 105.0, 3.2, (1.0, 0.98, 0.94), size_y=0.22)


def setup_camera() -> bpy.types.Object:
    cdata = bpy.data.cameras.new("MainCam")
    cdata.lens = 54.0
    cdata.dof.use_dof = True
    cdata.dof.aperture_fstop = 4.5
    cam = bpy.data.objects.new("MainCam", cdata)
    bpy.context.collection.objects.link(cam)
    bpy.context.scene.camera = cam
    return cam


def point_camera(cam: bpy.types.Object, loc: Vector, target: Vector) -> None:
    cam.location = loc
    direction = target - loc
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.data.dof.focus_distance = (target - loc).length


def apply_cut_state(knife: bpy.types.Object, live_slice: bpy.types.Object, seam: Vector, t: float) -> None:
    cut_x = seam.x
    if t < 0.16:
        p = smoothstep(t / 0.16)
        knife.location = (cut_x, -0.34 - 0.12 * p, seam.z + 0.50 - 0.14 * p)
        knife.rotation_euler = (math.radians(8.0 - 4.0 * p), math.radians(2.0), math.radians(88.0))
        live_slice.location = (cut_x + 0.068, -0.645, seam.z + 0.11)
        live_slice.rotation_euler = (0.0, math.radians(-1.0), 0.0)
    elif t < 0.62:
        p = smoothstep((t - 0.16) / 0.46)
        knife.location = (cut_x, -0.46 - 0.56 * p, seam.z + 0.36 - 0.29 * p)
        knife.rotation_euler = (math.radians(4.0 - 3.0 * p), math.radians(1.5), math.radians(88.0))

        sep = smoothstep(max(0.0, (p - 0.35) / 0.65))
        live_slice.location = (
            cut_x + 0.068 - 0.042 * sep,
            -0.645 - 0.004 * sep,
            seam.z + 0.11 - 0.012 * sep,
        )
        live_slice.rotation_euler = (0.0, math.radians(-1.0 - 13.0 * sep), math.radians(-0.8 * sep))
    elif t < 0.80:
        p = smoothstep((t - 0.62) / 0.18)
        knife.location = (
            cut_x + 0.06 * p,
            -1.02 - 0.34 * p,
            seam.z + 0.07 + 0.14 * math.sin(p * math.pi) - 0.09 * p,
        )
        knife.rotation_euler = (
            math.radians(1.0 + 78.0 * p),
            math.radians(1.5 * (1.0 - p)),
            math.radians(88.0 - 78.0 * p),
        )
        live_slice.location = (
            cut_x + 0.026 - 0.038 * p,
            -0.649 - 0.004 * p,
            seam.z + 0.098 - 0.010 * p,
        )
        live_slice.rotation_euler = (0.0, math.radians(-14.0 - 14.0 * p), math.radians(-1.2 * p))
    else:
        knife.location = (cut_x + 0.18, -1.62, 0.048)
        knife.rotation_euler = (math.radians(84.0), 0.0, math.radians(8.0))
        live_slice.location = (cut_x - 0.012, -0.653, seam.z + 0.088)
        live_slice.rotation_euler = (0.0, math.radians(-28.0), math.radians(-1.2))


def main() -> None:
    clear_scene()
    mats = build_materials()
    board_z = build_counter_and_board(mats)
    live_slice, seam = build_salmon_and_garnish(mats, board_z)
    build_served_plate(mats)
    knife = build_yanagiba(mats)
    setup_world_and_lights()
    cam = setup_camera()

    # Dedicated Act III 'Served Plate' finale matching the calm right-side framing of the Empty Plate Hero!
    apply_cut_state(knife, live_slice, seam, 0.96)
    setup_render(1600, 900, SERVED_SAMPLES)
    point_camera(cam, Vector((-1.15, -1.65, 1.55)), Vector((0.30, 1.05, 0.14)))
    bpy.context.scene.render.filepath = str(OUT_DIR / "plate_served.png")
    bpy.ops.render.render(write_still=True)
    print("RENDERED SERVED FINALE -> plate_served.png")

    if PREVIEW_SHOTS:
        setup_render(960, 540, FRAME_SAMPLES)
        for fname, t in [("shot_cut.png", 0.42), ("shot_end.png", 0.94)]:
            apply_cut_state(knife, live_slice, seam, t)
            ang = math.radians(-118 + 76 * t)
            target = Vector((0.36, -0.35, 0.22))
            r = 3.55 - 0.35 * math.sin(t * math.pi)
            elev = 1.52 - 0.30 * math.sin(t * math.pi)
            point_camera(cam, Vector((target.x + r * math.cos(ang), target.y + r * math.sin(ang), elev)), target)
            bpy.context.scene.render.filepath = str(OUT_DIR / fname)
            bpy.ops.render.render(write_still=True)
            print(f"PREVIEW SHOT -> {fname}")
        return

    # 48 crisp, Vercel-friendly scroll-scrubbable hiki-kiri frames!
    setup_render(1152, 648, FRAME_SAMPLES)
    target = Vector((0.36, -0.35, 0.22))
    start_ang = math.radians(-118)
    end_ang = math.radians(-38)

    for i in range(NUM_FRAMES):
        t = i / float(NUM_FRAMES - 1)
        apply_cut_state(knife, live_slice, seam, t)
        ang = start_ang + (end_ang - start_ang) * t
        r = 3.55 - 0.35 * math.sin(t * math.pi)
        elev = 1.52 - 0.30 * math.sin(t * math.pi)
        point_camera(cam, Vector((target.x + r * math.cos(ang), target.y + r * math.sin(ang), elev)), target)
        bpy.context.scene.render.filepath = str(FRAMES_DIR / f"frame_{i+1:04d}.png")
        bpy.ops.render.render(write_still=True)
        if (i + 1) % 8 == 0 or i == 0 or i == NUM_FRAMES - 1:
            print(f"FRAME {i+1:02d}/{NUM_FRAMES} done")

    print("ALL 48 HIKI-KIRI RENDERS COMPLETE!")


if __name__ == "__main__":
    main()
