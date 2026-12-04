import Lottie from "lottie-react";

const AnimationLottie = ({ animationPath }) => {
  return (
    <Lottie
      loop={true}
      autoplay={true}
      animationData={animationPath}
      style={{ width: "95%" }}
    />
  );
};

export default AnimationLottie;
