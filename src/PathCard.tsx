type PathCardProps = {
  title: string;
  imageClass: string;
};

function PathCard({ title, imageClass }: PathCardProps) {
  return (
    <article className={`path-card ${imageClass}`}>
      <h3>{title}</h3>
    </article>
  );
}

export default PathCard;