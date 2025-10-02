import React,{useEffect, useState} from 'react'
import {auth,provider} from '../firebase'
import styled from 'styled-components'
import {selectUserName,selectUserPhoto,setUserLogin,setSignOut} from '../features/user/userSlice'
import {useDispatch,useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'

const Header=()=>{
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const userName=useSelector(selectUserName)
    const userPhoto=useSelector(selectUserPhoto)

    useEffect(()=>{
        auth.onAuthStateChanged(async(user)=>{
            if(user){
                dispatch(setUserLogin({
                    name:user.displayName,
                    email:user.email,
                    photo:user.photoURL
                }))
                navigate("/") 
            }
        })
    })

    const signIn=()=>{
        auth.signInWithPopup(provider)
        .then((result)=>{
            let user=result.user
            dispatch(setUserLogin({
                name:user.displayName,
                email:user.email,
                photo:user.photoURL
            }))
            navigate("/")
        })
    }

    const signOut=()=>{
        auth.signOut()
        .then(()=>{
            dispatch(setSignOut())
            navigate("/login")
        })
    }
    return(
        <Nav>
            <Logo src="/images/logo.svg"/>
            {!userName?
                <LoginContainer>
                    <Login onClick={signIn}>Login</Login>
                </LoginContainer>:
                <>
                    <NavMenu>
                        <a href="#">
                            <img src="/images/home-icon.svg"/>
                            <span>Home</span>
                        </a>
                        <a href="#">
                            <img src="/images/search-icon.svg"/>
                            <span>Search</span>
                        </a>
                        <a href="#">
                            <img src="/images/watchlist-icon.svg"/>
                            <span>Watchlist</span>
                        </a>
                        <a href="#">
                            <img src="/images/original-icon.svg"/>
                            <span>Originals</span>
                        </a>
                        <a href="#">
                            <img src="/images/movie-icon.svg"/>
                            <span>Movies</span>
                        </a>
                        <a href="#">
                            <img src="/images/series-icon.svg"/>
                            <span>Series</span>
                        </a>
                    </NavMenu>
                    <UserImg 
                        onClick={signOut}
                        src='/noprofileicon.png'/>
                </>
            }
            
        </Nav>
    )
}

export default Header

const Nav = styled.nav`
        height:70px;
        background:#090b13;
        color:white;
        display:flex;
        align-items:center;
        padding:0 36px;
        overflow:hidden;
`

const Logo=styled.img`
    width:80px;
`

const NavMenu=styled.div`
    display:flex;
    flex:1;
    margin-left:35px;
    align-items:center;
    a{
        display:flex;
        align-items:center;
        padding:0 12px;
        text-transform:uppercase;
        cursor:pointer;
        img{
            height:20px;
        }
        span{
            &:after{
                content:"";
                height:2px;
                background:#fff;
                position:absolute;
                left:0;
                right:0;
                bottom:-6px;
                opacity:0;
                transform-origin:left center;
                transition:all 250ms cubic-bezier(0.25,0.46,0.45,0.94) 0s;
                transform:scaleX(0);
            }
        }       
        &:hover{
            span:after{
                opacity:1;
                transform:scaleX(1);
            }            
        }
    }
    
`

const UserImg=styled.img`
    width:48px;
    height:48px;
    border-radius:50%;
`

const Login=styled.div`
    border:1px solid #f9f9f9;
    padding:8px 16px;
    border-radius:4px;
    letter-spacing:1.5px;
    text-transform:uppercase;
    background-color:rgba(0,0,0,0.6);
    transition:all 0.2s ease 0s;
    cursor:pointer;

    &:hover{
        background-color:#f9f9f9;
        color:#000;
        border-color:transparent;
    }
`

const LoginContainer=styled.div`
    flex:1;
    display:flex;
    justify-content:flex-end;
`