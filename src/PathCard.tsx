type PathCardProps = {
  title: string;
  imageClass: string;
  onSelect: () => void;
};

function PathCard({ title, imageClass, onSelect }: PathCardProps) {
  return (
    <button className={`path-card ${imageClass}`} onClick={onSelect}>
      <span>{title}</span>
    </button>
  );
}

export default PathCard;