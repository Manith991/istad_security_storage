import React from 'react'
import CounterComponent from '../components/TestComponents/CounterComponent'
import { CreateProductForm } from '../components/Forms/CreateProductForm'
import { NavbarComponent } from '../components/HeaderFooter/NavbarComponent'


export default function AboutPage() {
  return (
    <>
    <NavbarComponent/>
      <CreateProductForm accessToken={"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJyaXRoc2FyYW1hbml0aDAwMUBnbWFpbC5jb20iLCJleHAiOjE3NTQyNzE1OTUsInR5cGUiOiJhY2Nlc3MifQ.-30OQ4I3wGkl2575sV-oNiDKLDjeI_a6TGntCGgVusU"} />
       <CounterComponent />
    </>
  )
}
