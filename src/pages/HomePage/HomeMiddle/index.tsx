import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from './index.module.css';
import axios, { type AxiosResponse } from "axios";

const HomeMiddle = () => {
  // 文章数据
  interface articlesAbout {
    id: string,
    author: string,
    time: string,
    title: string,
    about: string
  }
  const [articles, setArticles] = useState<articlesAbout[]>([])
  useEffect(() => {
    const fetchArticlesAbout = async () => {
      try {
        const resp: AxiosResponse<articlesAbout[]> = await axios.get('http://localhost:3000/articlesAbout')
        setArticles(resp.data)
      }
      catch (error) {
        console.error("Error fetching articlesAbout:", error);
      }
    }
    fetchArticlesAbout()
  }, [])
  // 轮播图图片路径
  const images = [
    '/images/001.jpg',
    '/images/004.jpg',
    '/images/005.jpg',
  ];
  // 记录轮播图索引
  const [index, setIndex] = useState(0);
  // 使用useNavigate
  const navigate = useNavigate();
  // 提升定时器id作用域
  const timer = useRef<number | undefined>(undefined);
  // 轮播图实现
  function carousel() {
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      setIndex((prevCount) => (prevCount + 1) % images.length);
    }, 3000);
  }
  // 处理用户选择某张轮播图
  const handlerSelectImg = (index: number) => {
    // 关闭定时器
    clearInterval(timer.current)
    // 切换到用户选择的图片
    setIndex(index);
    // 重新开启定时器
    carousel()
  }
  // 鼠标悬浮在图片上时关闭定时器
  const handlerMouseEnter = () => {
    clearInterval(timer.current);
  }
  // 鼠标移出图片重新开启定时器
  const handlerMouseLeave = () => {
    carousel()
  }
  // 在页面挂在后开启定时器
  useEffect(carousel, [])
  return (
    <>
      {articles.length !== 0 && (
        // 中间轮播图和文章列表部分
        <div className={`${styles.middle} clearfix`}>
          <div className={styles.container}>
            <div
              className={`${styles.leftpart} leftfix`}
              onMouseEnter={() => handlerMouseEnter()}
              onMouseLeave={() => handlerMouseLeave()}
            >
              {images.map((url, myIndex) => (
                <img
                  key={myIndex}
                  src={url}
                  className={index === myIndex ? styles.showimg : styles.hiddenimg}
                />
              ))}
              <ul>
                {images.map((_, myIndex) => (
                  <li
                    key={myIndex}
                    className={index === myIndex ? styles.showli : styles.hiddenli}
                    onClick={() => { handlerSelectImg(myIndex) }}
                  ></li>
                ))}
              </ul>
            </div>
            <div className={`${styles.rightpart} leftfix`}>
              <div className={styles.right_toppart} onClick={() => navigate(`/article/${articles[0].id}`)}>
                <h1 title={articles[0].title}>{articles[0].title}</h1>
                <p>{articles[0].about}</p>
                <span>{articles[0].author}&nbsp;·&nbsp;{articles[0].time}</span>
              </div>
              <div className={styles.right_middlepart} onClick={() => navigate(`/article/${articles[1].id}`)}>
                <h1 title={articles[1].title}>{articles[1].title}</h1>
                <p>{articles[1].about}</p>
                <span>{articles[0].author}&nbsp;·&nbsp;{articles[0].time}</span>
              </div>
              <div className={styles.rigth_bottompart} onClick={() => navigate(`/article/${articles[2].id}`)}>
                <h1 title={articles[2].title}>{articles[2].title}</h1>
                <p>{articles[2].about}</p>
                <span>{articles[0].author}&nbsp;·&nbsp;{articles[0].time}</span>
              </div>
            </div>
          </div>
        </div>)}
    </>
  )
}

export default HomeMiddle
