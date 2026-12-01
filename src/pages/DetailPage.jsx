import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { menus } from '../data/menus.js'

const DetailPage = () => {
  const { id } = useParams()

  return (

  <div>DetailPage {id}의 페이지</div>
  )
}

export default DetailPage
