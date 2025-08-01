import logo from "../logo.svg";

const Test = () => {
  const handleClick = function () {
    alert("글씨를 클릭했습니다.");
  };
  return (
    <>
      <p onClick={handleClick}>나는 텍스트입니다.</p>
    </>
  );
};
export default Test;
