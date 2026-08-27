import { useEffect, useState } from "react";
import styles from './index.module.css'
import axios, { type AxiosResponse } from "axios";

const HomeBottom = () => {
  // 用于切换热门和最新
  const [boo, setboo] = useState(true)
  const handleKeyDown = () => {
    setboo(!boo)
  };
  // lists索引
  const lists = ['博主榜', '答主榜', '讲师榜', '全能榜']
  const [selectedList, setSelectedList] = useState(0);
  // endTimes索引
  const endTimes = ['本月', '季度', '年度', '总榜']
  const [selectedEndTime, setSelectedEndTime] = useState(0);
  // 排行榜数据
  const charts = [
    [
      [{ id: 1, imgUrl: '/images/003.jpg', username: 'asdas', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'awndas', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: '哇哇哇', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '阿松大', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温泉', score: 111 },

      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sadsd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 'asd', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温泉', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sadsd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换ty行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 'ty', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: 'hj', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: '45', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: '254', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '12', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '45', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '1温泉', score: 111 },
      ]
    ],
    [
      [{ id: 1, imgUrl: '/images/003.jpg', username: '@@', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'aw##ndas', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换!!行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: '哇%%哇哇', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '阿^^松大', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温泉**', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sadsd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换asd行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 'adsasd', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温sdf泉', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sad5sd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换twy行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asasdd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 't54y', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: 'h54j', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: '4asd5', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: '2asd54', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '12ads', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asadsd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '4dsa5', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '1温ads泉', score: 111 },
      ]
    ],
    [
      [{ id: 1, imgUrl: '/images/003.jpg', username: '@@', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'aw##ndas', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换!!行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: '哇%%哇哇', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '阿^^松大', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温泉**', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sadsd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换asd行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 'adsasd', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温sdf泉', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sad5sd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换twy行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asasdd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 't54y', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: 'h54j', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: '4asd5', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: '2asd54', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '12ads', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asadsd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '4dsa5', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '1温ads泉', score: 111 },
      ]
    ],
    [
      [{ id: 1, imgUrl: '/images/003.jpg', username: '@@', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'aw##ndas', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换!!行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: '哇%%哇哇', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '阿^^松大', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温泉**', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sadsd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换asd行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 'adsasd', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '温sdf泉', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: 'eqwe', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: 'sad5sd', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '换twy行', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asasdd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: 't54y', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: 'h54j', score: 111 },
      ],

      [{ id: 1, imgUrl: '/images/003.jpg', username: '4asd5', score: 666 },
      { id: 2, imgUrl: '/images/003.jpg', username: '2asd54', score: 555 },
      { id: 3, imgUrl: '/images/003.jpg', username: '12ads', score: 444 },
      { id: 4, imgUrl: '/images/003.jpg', username: 'asadsd', score: 333 },
      { id: 5, imgUrl: '/images/003.jpg', username: '4dsa5', score: 222 },
      { id: 6, imgUrl: '/images/003.jpg', username: '1温ads泉', score: 111 },
      ]
    ],
  ]
  // 用于切换tip公告内容状态
  const [close, setClose] = useState(true)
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
      const reps: AxiosResponse<articlesAbout[]> = await axios.get(
        'http://localhost:3000/articlesAbout'
      )
      setArticles(reps.data)
    }
    fetchArticlesAbout()
  }, [])

  return (
    <>
      {
        articles.length !== 0 && (
          // 下面tip, 导航栏, 文章, 排行榜
          <><div className={styles.bottom}>
            <div className={styles.container}>
              {/* tip部分 */}
              <>
                {close &&
                  <div className={styles.tip}>
                    <span>message</span>
                    <p>开发者社区首页、文章模块更新啦！欢迎您移步至“建议与反馈”专区提供宝贵建议~</p>
                    <button onClick={() => setClose(false)}>×</button>
                  </div>}
              </>
              <div className={`${styles.main} clearfix`}>
                <div className={`${styles.main_leftpart} leftfix`}>
                  {/* 导航栏 */}
                  <div className={styles.main_bar}>
                    <ul className="clearfix">
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        Unite2024
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        新手答疑
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        技术支持
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        团结工作
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        微信小游戏
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        技术交流
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        账号及许可证
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        车机产品
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        UCS在线服务
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        Unity引擎
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        p...SCM
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        工业解决方案
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        工作机会
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-anthropic" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M9.218 2h2.402L16 12.987h-2.402zM4.379 2h2.512l4.38 10.987H8.82l-.895-2.308h-4.58l-.896 2.307H0L4.38 2.001zm2.755 6.64L5.635 4.777 4.137 8.64z" />
                        </svg>
                        建议与反馈
                      </li>
                    </ul>
                  </div>
                  {/* 文章 */}
                  <div className={styles.articles}>
                    <div className={styles.topbar}>
                      <span tabIndex={0} onKeyDown={handleKeyDown} onClick={handleKeyDown} className={boo ? styles.textchange : ''}>热门</span>
                      <span tabIndex={0} onKeyDown={handleKeyDown} onClick={handleKeyDown} className={!boo ? styles.textchange : ''}>最新</span>
                    </div>
                    <div className={styles.middlebar}>
                      <ul>
                        <li>技术支持</li>
                        <li>微信小游戏</li>
                        <li>网络技术</li>
                        <li>信息安全</li>
                        <li>C++</li>
                        <li>C#</li>
                        <li>Python</li>
                        <li>人工智能</li>
                        <li>信息支持</li>
                        <li>科学上网</li>
                        <li>课程</li>
                        <li>许可证</li>
                        <li>Linux</li>
                        <li>大学堂</li>
                        <li>前端框架</li>
                        <li>数据分析</li>
                      </ul>
                    </div>
                    <div className={styles.content}>
                      <div className={styles.img}>
                        <img src="/images/002.jpg" alt="Anya" />
                      </div>
                      <div className={styles.text}>
                        <h2>游戏中角色运动的一些问题（附代码）</h2>
                        <p>记录了以前学习游戏角色运动遇到的一系列问题，并且给出了相应的解决方案。不保证解决方案一定有效，但是希望能为你提供一些帮助~</p>
                        <div className={styles.label}>
                          <span>角色运动</span>
                          <span>游戏开发</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* 排行榜 */}
                <div className={`${styles.main_ranking} leftfix`}>
                  <div className={styles.list}>
                    <ul>
                      {lists.map((list, index) => (
                        <li
                          key={index}
                          className={selectedList === index ? styles.selectedlist : ''}
                          onClick={() => setSelectedList(index)}
                        >{list}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.endtime}>
                    <ul>
                      {endTimes.map((endTime, index) => (
                        <li
                          key={index}
                          className={selectedEndTime === index ? styles.selectedendtime : ''}
                          onClick={() => setSelectedEndTime(index)}
                        >{endTime}</li>
                      ))}
                    </ul>
                    <span>*每月第一天结算</span>
                  </div>
                  <div className={styles.chart}>
                    <ul>{charts[selectedList][selectedEndTime].map((chart, index) => {
                      let icon;
                      switch (index + 1) {
                        case 1:
                          icon = (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-1-circle" viewBox="0 0 16 16">
                            <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M9.283 4.002V12H7.971V5.338h-.065L6.072 6.656V5.385l1.899-1.383z" />
                          </svg>)
                          break;
                        case 2:
                          icon = (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-2-circle" viewBox="0 0 16 16">
                            <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.646 6.24v.07H5.375v-.064c0-1.213.879-2.402 2.637-2.402 1.582 0 2.613.949 2.613 2.215 0 1.002-.6 1.667-1.287 2.43l-.096.107-1.974 2.22v.077h3.498V12H5.422v-.832l2.97-3.293c.434-.475.903-1.008.903-1.705 0-.744-.557-1.236-1.313-1.236-.843 0-1.336.615-1.336 1.306" />
                          </svg>)
                          break;
                        case 3:
                          icon = (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-3-circle" viewBox="0 0 16 16">
                            <path d="M7.918 8.414h-.879V7.342h.838c.78 0 1.348-.522 1.342-1.237 0-.709-.563-1.195-1.348-1.195-.79 0-1.312.498-1.348 1.055H5.275c.036-1.137.95-2.115 2.625-2.121 1.594-.012 2.608.885 2.637 2.062.023 1.137-.885 1.776-1.482 1.875v.07c.703.07 1.71.64 1.734 1.917.024 1.459-1.277 2.396-2.93 2.396-1.705 0-2.707-.967-2.754-2.144H6.33c.059.597.68 1.06 1.541 1.066.973.006 1.6-.563 1.588-1.354-.006-.779-.621-1.318-1.541-1.318" />
                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8" />
                          </svg>)
                          break;

                        default:
                          icon = index + 1
                          break;
                      }
                      return (
                        <li
                          key={chart.id}
                        >
                          <div className={styles.icon}>{icon}</div>
                          <img src={chart.imgUrl} alt="avatar" />
                          <span>{chart.username}</span>
                          <span>+{chart.score}</span>
                        </li>
                      )
                    })}</ul>
                  </div>
                </div>
              </div>
              <div className={styles.more}>
                <img src="/images/002.jpg" />
                <div className={styles.textpart}>
                  <h2>{articles[0].title}</h2>
                  <p>{articles[0].about}</p>
                  <div className={styles.label}>
                    <span>网页开发</span>
                    <span>前端通信</span>
                    <span>{articles[0].author}&nbsp;·&nbsp;{articles[0].time}</span>
                  </div>
                </div>
              </div>
              <div className={styles.more}>
                <img src="/images/002.jpg" />
                <div className={styles.textpart}>
                  <h2>{articles[1].title}</h2>
                  <p>{articles[1].about}</p>
                  <div className={styles.label}>
                    <span>前端开发</span>
                    <span>HTML</span>
                    <span>{articles[1].author}&nbsp;·&nbsp;{articles[1].time}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
            <div style={{ height: '2000px' }}></div>
          </>
        )
      }
    </>
  )
}

export default HomeBottom