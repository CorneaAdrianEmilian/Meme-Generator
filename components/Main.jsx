import {useState, useEffect} from "react"

export default function Main() {
  const [meme,setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imageUrl: "http://i.imgflip.com/1bij.jpg"
  })

const [memeList,setMemeList]= useState([])


useEffect(()=>
  {
  fetch("https://api.imgflip.com/get_memes")
  .then(data=> data.json())
  .then(data=> setMemeList(data.data.memes))
  },[])

  function getRandomMeme()
  {
    const newMeme= memeList[(Math.floor(Math.random() * memeList.length))]
    setMeme(prevMeme=> ({...prevMeme,imageUrl:newMeme.url}))
  }



  function handleChange(event)
  {
    const {value, name} = event.currentTarget
    setMeme( prevMeme=> 
      {
        return {...prevMeme, [name]:value}
      }
    )
  }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        value={meme.topText}
                        onChange={handleChange}

                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        value={meme.bottomText}
                        onChange={handleChange}
                    />
                </label>
                <button onClick={getRandomMeme}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}