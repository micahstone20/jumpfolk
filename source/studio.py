"""Studio camera and softbox rig. Run after npm run models. Requires bpy 4.5 and numpy < 2."""
import bpy, math, os, sys
from mathutils import Vector
from pathlib import Path
from math import sin,cos,pi
def shoot(name,coverSize,first,last):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.render.fps=24
    bpy.ops.import_scene.gltf(filepath=str(Path('.cache/'+name+'.glb').resolve()))
    scene.render.engine='CYCLES'
    scene.cycles.samples=12
    scene.cycles.max_bounces=4
    scene.cycles.diffuse_bounces=2
    scene.cycles.use_denoising=True
    scene.cycles.use_adaptive_sampling=True
    scene.cycles.use_persistent_data=True
    scene.render.threads_mode='FIXED'
    scene.render.threads=7
    scene.render.film_transparent=True
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGBA'
    scene.render.resolution_percentage=100
    scene.view_settings.view_transform='Khronos PBR Neutral'
    world=bpy.data.worlds.new('Daylight')
    world.use_nodes=True
    scene.world=world
    world.node_tree.nodes['Background'].inputs[0].default_value=(.94,.956,1,1)
    world.node_tree.nodes['Background'].inputs[1].default_value=.46
    def aim(obj,at):
        obj.rotation_euler=(Vector(at)-obj.location).to_track_quat('-Z','Y').to_euler()
    def softbox(loc,size,power,color):
        bpy.ops.object.light_add(type='AREA',location=loc)
        obj=bpy.context.object
        obj.data.shape='DISK'
        obj.data.size=size
        obj.data.energy=power
        obj.data.color=color
        aim(obj,(0,0,1.27))
    softbox((-3.7,-4,5.8),4.4,425,(1,.89,.79))
    softbox((3.5,-4,3.1),4.2,235,(.83,.91,1))
    softbox((2.2,2.6,5),3,650,(1,.91,.82))
    softbox((-3,1.4,2.8),2.2,190,(.86,.91,1))
    bpy.ops.object.camera_add()
    cam=bpy.context.object
    scene.camera=cam
    cam.data.type='ORTHO'
    for i in range(first,last+1):
        scene.frame_set(i)
        if i==0:
            scale,theta,z,x={'zippli':(3.14,-.27,1.364,-.054),'puddlum':(2.69,.23,1.198,-.043),'glimkit':(2.84,.226,1.202,.049)}[name]
            tilt=.128;size=coverSize
            scene.cycles.samples=32 if size>=768 else 10
        else:
            theta=-.93;tilt=.064;scale=3.56;z=1.39;x=0;size=200
            scene.cycles.samples=7
        cam.data.ortho_scale=scale
        cam.location=(x+sin(theta)*9,-cos(theta)*9,z+9*tilt)
        aim(cam,(x,0,z))
        scene.render.resolution_x=scene.render.resolution_y=size
        scene.render.filepath=str(Path(f'.cache/{name}-{i}.png').resolve())
        bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    for name in sys.argv[4:] or ['zippli','puddlum','glimkit']:
        shoot(name,*map(int,sys.argv[1:4]))
