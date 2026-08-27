import { useAnimations, useGLTF } from "@react-three/drei";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";
import { SkeletonUtils } from "three-stdlib";
import { avatarUrlAtom } from "./UI";

export function LobbyAvatar({ ...props }) {
  const [avatarUrl] = useAtom(avatarUrlAtom);

  const avatar = useRef();

  const { scene } = useGLTF(
    avatarUrl || "/models/characterRIGGED.glb"
  );

  const { animations: idleAnimation } = useGLTF(
    "/animations/Standing Idle.glb"
  );

  const { animations: greetingAnimation } = useGLTF(
    "/animations/Greeting.glb"
  );

  // Clone the avatar
  const clone = useMemo(
    () => SkeletonUtils.clone(scene),
    [scene]
  );

  // Rename clips
  const animationClips = useMemo(() => {
    const idle = idleAnimation[0]?.clone();
    const greeting = greetingAnimation[0]?.clone();

    if (idle) idle.name = "Idle";
    if (greeting) greeting.name = "Greeting";

    return [idle, greeting].filter(Boolean);
  }, [idleAnimation, greetingAnimation]);

  const { actions } = useAnimations(animationClips, avatar);

  const [animation, setAnimation] = useState("Idle");
  const [init, setInit] = useState(false);

  // Play current animation
  useEffect(() => {
    const action = actions[animation];

    if (!action) return;

    action
      .reset()
      .fadeIn(init ? 0.3 : 0)
      .play();

    setInit(true);

    return () => action.fadeOut(0.3);
  }, [animation, actions]);

  // Greeting loop
  useEffect(() => {
    if (!greetingAnimation[0]) return;

    let timeout1;
    let timeout2;

    const playGreeting = () => {
      timeout1 = setTimeout(() => {
        setAnimation("Greeting");

        timeout2 = setTimeout(() => {
          setAnimation("Idle");

          // Repeat again after 3 seconds
          playGreeting();
        }, greetingAnimation[0].duration * 1000);
      }, 3000);
    };

    playGreeting();

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [greetingAnimation]);

  return (
    <group {...props} dispose={null}>
      <primitive object={clone} ref={avatar} />
    </group>
  );
}

useGLTF.preload("/models/characterRIGGED.glb");
useGLTF.preload("/animations/Standing Idle.glb");
useGLTF.preload("/animations/Greeting.glb");