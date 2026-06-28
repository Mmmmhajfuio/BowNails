'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const FestivityHero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const spheresRef = useRef<THREE.Mesh[]>([])
  const forcesRef = useRef<Map<string, THREE.Vector3>>(new Map())
  const loadingCompleteRef = useRef(false)

  useEffect(() => {
    if (!canvasRef.current) return

    const initThreeJS = () => {
      const scene = new THREE.Scene()
      sceneRef.current = scene

      const camera = new THREE.PerspectiveCamera(
        25,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      )
      camera.position.z = 24
      cameraRef.current = camera

      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current!,
        antialias: true,
        alpha: true
      })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(window.devicePixelRatio)
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      rendererRef.current = renderer

      let isMouseDown = false
      let mouseX = 0
      let mouseY = 0
      let targetRotationX = 0
      let targetRotationY = 0
      let rotationX = 0
      let rotationY = 0

      const onMouseDown = (event: MouseEvent) => {
        isMouseDown = true
        mouseX = event.clientX
        mouseY = event.clientY
      }

      const onMouseUp = () => {
        isMouseDown = false
      }

      const onMouseMove = (event: MouseEvent) => {
        if (isMouseDown) {
          const deltaX = event.clientX - mouseX
          const deltaY = event.clientY - mouseY

          targetRotationY += deltaX * 0.01
          targetRotationX += deltaY * 0.01

          mouseX = event.clientX
          mouseY = event.clientY
        }
      }

      window.addEventListener('mousedown', onMouseDown)
      window.addEventListener('mouseup', onMouseUp)
      window.addEventListener('mousemove', onMouseMove)

      const radii = [1, 0.6, 0.8, 0.4, 0.9, 0.7, 0.9, 0.3, 0.2, 0.5, 0.6, 0.4, 0.5, 0.6, 0.7, 0.3, 0.4, 0.8, 0.7, 0.5, 0.4, 0.6, 0.35, 0.38, 0.9, 0.3, 0.6, 0.4, 0.2, 0.35, 0.5, 0.15, 0.2, 0.25, 0.4, 0.8, 0.76, 0.8, 1, 0.8, 0.7, 0.8, 0.3, 0.5, 0.6, 0.55, 0.42, 0.75, 0.66, 0.6]

      const positions = [
        { x: 0, y: 0, z: 0 },
        { x: 1.2, y: 0.9, z: -0.5 },
        { x: 1.8, y: -0.3, z: 0 },
        { x: -1, y: -1, z: 0 },
        { x: -1, y: 1.62, z: 0 },
        { x: -1.65, y: 0, z: -0.4 },
        { x: -2.13, y: -1.54, z: -0.4 },
        { x: 0.8, y: 0.94, z: 0.3 },
        { x: 0.5, y: -1, z: 1.2 },
        { x: -0.16, y: -1.2, z: 0.9 },
        { x: 1.5, y: 1.2, z: 0.8 },
        { x: 0.5, y: -1.58, z: 1.4 },
        { x: -1.5, y: 1, z: 1.15 },
        { x: -1.5, y: -1.5, z: 0.99 },
        { x: -1.5, y: -1.5, z: -1.9 },
        { x: 1.85, y: 0.8, z: 0.05 },
        { x: 1.5, y: -1.2, z: -0.75 },
        { x: 0.9, y: -1.62, z: 0.22 },
        { x: 0.45, y: 2, z: 0.65 },
        { x: 2.5, y: 1.22, z: -0.2 },
        { x: 2.35, y: 0.7, z: 0.55 },
        { x: -1.8, y: -0.35, z: 0.85 },
        { x: -1.02, y: 0.2, z: 0.9 },
        { x: 0.2, y: 1, z: 1 },
        { x: -2.88, y: 0.7, z: 1 },
        { x: -2, y: -0.95, z: 1.5 },
        { x: -2.3, y: 2.4, z: -0.1 },
        { x: -2.5, y: 1.9, z: 1.2 },
        { x: -1.8, y: 0.37, z: 1.2 },
        { x: -2.4, y: 1.42, z: 0.05 },
        { x: -2.72, y: -0.9, z: 1.1 },
        { x: -1.8, y: -1.34, z: 1.67 },
        { x: -1.6, y: 1.66, z: 0.91 },
        { x: -2.8, y: 1.58, z: 1.69 },
        { x: -2.97, y: 2.3, z: 0.65 },
        { x: 1.1, y: -0.2, z: -1.45 },
        { x: -4, y: 1.78, z: 0.38 },
        { x: 0.12, y: 1.4, z: -1.29 },
        { x: -1.64, y: 1.4, z: -1.79 },
        { x: -3.5, y: -0.58, z: 0.1 },
        { x: -0.1, y: -1, z: -2 },
        { x: -4.5, y: 0.55, z: -0.5 },
        { x: -3.87, y: 0, z: 1 },
        { x: -4.6, y: -0.1, z: 0.65 },
        { x: -3, y: 1.5, z: -0.7 },
        { x: -0.5, y: 0.2, z: -1.5 },
        { x: -1.3, y: -0.45, z: -1.5 },
        { x: -3.35, y: 0.25, z: -1.5 },
        { x: -4.76, y: -1.26, z: 0.4 },
        { x: -4.32, y: 0.85, z: 1.4 },
        { x: -3.5, y: -1.82, z: 0.9 }
      ]

      const material = new THREE.MeshLambertMaterial({
        color: "#f9a8d4",
        emissive: "#831843"
      })

      const group = new THREE.Group()
      const spheres: THREE.Mesh[] = []

      positions.forEach((pos, index) => {
        const radius = radii[index % radii.length]
        const geometry = new THREE.SphereGeometry(radius, 64, 64)
        const sphere = new THREE.Mesh(geometry, material)
        sphere.position.set(pos.x, pos.y, pos.z)
        sphere.userData = { originalPosition: { ...pos }, radius }
        sphere.castShadow = true
        sphere.receiveShadow = true
        spheres.push(sphere)
        group.add(sphere)
      })

      scene.add(group)
      spheresRef.current = spheres

      const ambientLight = new THREE.AmbientLight(0xffffff, 1)
      scene.add(ambientLight)

      const spotLight = new THREE.SpotLight(0xffffff, 0.52)
      spotLight.position.set(14, 24, 30)
      spotLight.castShadow = true
      scene.add(spotLight)

      const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.2)
      directionalLight1.position.set(0, -4, 0)
      scene.add(directionalLight1)

      const animateValue = (setValue: (value: number) => void, start: number, end: number, duration: number, delay = 0) => {
        setTimeout(() => {
          const startTime = Date.now()
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setValue(start + (end - start) * eased)

            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          animate()
        }, delay)
      }

      const raycaster = new THREE.Raycaster()
      const mouse = new THREE.Vector2()
      const tempVector = new THREE.Vector3()
      const forces = new Map<string, THREE.Vector3>()
      forcesRef.current = forces

      const initY = -25
      const revolutionRadius = 4
      const revolutionDuration = 2
      const breathingAmplitude = 0.1
      const breathingSpeed = 0.002

      spheres.forEach((sphere) => {
        sphere.position.y = initY
      })

      const initLoadingAnimation = () => {
        spheres.forEach((sphere, i) => {
          const delay = i * 20

          animateValue((v) => { sphere.position.y = v }, initY, revolutionRadius, revolutionDuration * 500, delay)

          setTimeout(() => {
            animateValue((v) => { sphere.position.y = v }, revolutionRadius, initY / 5, revolutionDuration * 500)
          }, delay + revolutionDuration * 500)

          setTimeout(() => {
            const orig = sphere.userData.originalPosition as { x: number; y: number; z: number }
            animateValue((v) => { sphere.position.x = v }, sphere.position.x, orig.x, 600)
            animateValue((v) => { sphere.position.y = v }, sphere.position.y, orig.y, 600)
            animateValue((v) => { sphere.position.z = v }, sphere.position.z, orig.z, 600)
          }, delay + revolutionDuration * 1000)
        })
      }

      const onMouseMoveInteraction = (event: MouseEvent) => {
        if (!loadingCompleteRef.current) return

        mouse.x = (event.clientX / window.innerWidth) * 2 - 1
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

        raycaster.setFromCamera(mouse, camera)
        const intersects = raycaster.intersectObjects(spheres)

        if (intersects.length > 0) {
          const hoveredSphere = intersects[0].object as THREE.Mesh
          const force = new THREE.Vector3()
          force.subVectors(intersects[0].point, hoveredSphere.position).normalize().multiplyScalar(0.2)
          forces.set(hoveredSphere.uuid, force)
        }
      }

      const handleCollisions = () => {
        for (let i = 0; i < spheres.length; i++) {
          const sphereA = spheres[i]
          const radiusA = sphereA.userData.radius as number

          for (let j = i + 1; j < spheres.length; j++) {
            const sphereB = spheres[j]
            const radiusB = sphereB.userData.radius as number
            const distance = sphereA.position.distanceTo(sphereB.position)
            const minDistance = (radiusA + radiusB) * 1.2

            if (distance < minDistance) {
              tempVector.subVectors(sphereB.position, sphereA.position)
              tempVector.normalize()

              const pushStrength = (minDistance - distance) * 0.4
              sphereA.position.sub(tempVector.clone().multiplyScalar(pushStrength))
              sphereB.position.add(tempVector.clone().multiplyScalar(pushStrength))
            }
          }
        }
      }

      const animate = () => {
        requestAnimationFrame(animate)

        rotationX += (targetRotationX - rotationX) * 0.05
        rotationY += (targetRotationY - rotationY) * 0.05

        camera.position.x = Math.sin(rotationY) * 24
        camera.position.z = Math.cos(rotationY) * 24
        camera.position.y = Math.sin(rotationX) * 10
        camera.lookAt(0, 0, 0)

        if (loadingCompleteRef.current) {
          const time = Date.now() * breathingSpeed
          spheres.forEach((sphere, i) => {
            const offset = i * 0.2
            const breathingY = Math.sin(time + offset) * breathingAmplitude
            const breathingZ = Math.cos(time + offset) * breathingAmplitude * 0.5

            const force = forces.get(sphere.uuid)
            if (force) {
              sphere.position.add(force)
              force.multiplyScalar(0.95)
              if (force.length() < 0.01) {
                forces.delete(sphere.uuid)
              }
            }

            const originalPos = sphere.userData.originalPosition as { x: number; y: number; z: number }
            tempVector.set(
              originalPos.x,
              originalPos.y + breathingY,
              originalPos.z + breathingZ
            )
            sphere.position.lerp(tempVector, 0.018)
          })

          handleCollisions()
        }
        renderer.render(scene, camera)
      }

      window.addEventListener("mousemove", onMouseMoveInteraction)
      initLoadingAnimation()

      setTimeout(() => {
        loadingCompleteRef.current = true
      }, (revolutionDuration + 1) * 1000)

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener("resize", handleResize)

      animate()

      return () => {
        window.removeEventListener("mousemove", onMouseMoveInteraction)
        window.removeEventListener("mousedown", onMouseDown)
        window.removeEventListener("mouseup", onMouseUp)
        window.removeEventListener("mousemove", onMouseMove)
        window.removeEventListener("resize", handleResize)
        renderer.dispose()
      }
    }

    const cleanup = initThreeJS()
    return cleanup
  }, [])

  return <canvas ref={canvasRef} className="h-full w-full" />
}

export default FestivityHero
