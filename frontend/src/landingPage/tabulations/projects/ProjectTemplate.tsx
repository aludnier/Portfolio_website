import  { type SkillProp } from "../Skills/SkillCard";
import SkillCard from "../Skills/SkillCard";
import "./ProjectTemplate.css"

type Link = {
    display : string;
    url : string;
}

export type ProjectProps = {
    title : string;
    description : string;
    img : string[];
    skills : SkillProp[];
    links : Link[];
}

function ProjectTemplate({ title , description, img, skills, links} : ProjectProps) {

    function openLightbox(src : string) {
      (document.getElementById('lightbox-img') as HTMLImageElement).src = src;
      document.getElementById('lightbox')?.classList.add('open');
    }

    return (
        <div className="template">
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="imageContainer">
            {img.map((url: string, index : number) => (
                <img id={index.toString()} key={url} src={url} onClick={() => openLightbox(url)} />
            ))}
          </div>
          <div id="lightbox" className="lightbox" onClick={(event) => event.currentTarget.classList.remove("open")}>
            <img id="lightbox-img" alt=""/>
          </div>

          <h2>Skils related :</h2>
          <div className="SkillCardGrid">
            {skills.map((props : SkillProp) => (
                <SkillCard
                key={props.name}
                logo={props.logo}
                name={props.name}
                desc={props.desc}
              />
            ))}
          </div>

          {(links.length > 0 ?
            <> 
            <h2>Usefull link :</h2>
            <li>
              {links.map((link : Link) => (
                <ul><a href={link.url} target="_blank"><u>{(link.display.trim() ? link.display : link.url)}</u></a></ul>
              ))}
            </li>
            </>
            : "")
        }
        </div>
    )
}

export default ProjectTemplate
