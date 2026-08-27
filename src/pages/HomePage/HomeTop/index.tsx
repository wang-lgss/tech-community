import { useEffect, useState } from "react";
import styles from './index.module.css';
import { Link } from 'react-router-dom';

const HomeTop = () => {
  const username = 'wang';
  const text = ['文章课堂', '问答课堂', '课堂问答', '文章活动', '活动文档']
  // 储存搜索结果
  const [results, setResults] = useState<string[]>([])
  // 输入框是否聚焦
  const [isFocus, setIsFocus] = useState(false)
  // 输入的内容
  const [value, setValue] = useState('')
  // 检测用户鼠标是否在文字提示框
  const [isInTipBox, setIsInTipBox] = useState(false)
  // const searchInput = useRef<HTMLInputElement>(null);
  // 输入内容搜索方法
  const search = (value: string) => {
    if (!value) {
      setResults([])
      return
    }
    const lowerCaseValue = value.toLocaleLowerCase()
    setResults(text.filter(item =>
      item.toLocaleLowerCase().includes(lowerCaseValue) && item !== value
    ))
  }
  // 防抖功能实现
  useEffect(() => {
    const handler = setTimeout(() => {
      search(value)
    }, 500);
    return () => {
      clearTimeout(handler)
    }
  }, [value])
  return (
    <>
      <div className={styles.topbar}>
        <div className={`${styles.container} clearfix`}>
          {/* 头像和用户名 */}
          <div className={`${styles.leftpart} leftfix`}>
            <img src="/images/003.jpg" alt="picture" />
            <span>{username}</span>
          </div>
          {/* 导航栏 */}
          <nav className="leftfix">
            <ul className="clearfix">
              <li><Link to='/article/1'>文章</Link></li>
              <li><Link to='/question'>问答</Link></li>
              <li><Link to='/classroom'>课堂</Link></li>
              <li><Link to='/activity'>活动</Link></li>
              <li><Link to='/document'>文档</Link></li>
            </ul>
          </nav>
          {/* 输入框和控件 */}
          <div className={`${styles.rightpart} rightfix`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className={`bi bi-search ${styles.search}`} viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
            <input
              type="text"
              placeholder="React"
              // ref={searchInput}
              onFocus={() => { setIsFocus(true) }}
              onBlur={() => { setIsFocus(false) }}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            {/* 搜索内容展示 */}
            <ul
              // onClick={() => searchInput.current?.focus()}
              onMouseEnter={() => setIsInTipBox(true)}
              onMouseLeave={() => setIsInTipBox(false)}
              style={isFocus || isInTipBox ? {} : { display: 'none' }}
            >
              {
                results.map((result, index) => (
                  <li key={index} onClick={() => { setValue(result) }}>{result}</li>
                ))
              }
            </ul>
            <button>搜索</button>
            <button>登录账号</button>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className={`bi bi-person ${styles.user}`} viewBox="0 0 16 16">
              <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeTop;
