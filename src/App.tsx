import { Outlet } from 'react-router-dom';
import './index.css';
import { useAppDispatch } from './store/hooks';
import { useEffect } from 'react';
import { fetchArticles } from './store/modules/articlesStore';

const App = () => {
    const dispatch = useAppDispatch()
    useEffect(() => {
        dispatch(fetchArticles())
    }, [dispatch])
    
    return (
        <>
            <Outlet></Outlet>
        </>
    )
}

export default App