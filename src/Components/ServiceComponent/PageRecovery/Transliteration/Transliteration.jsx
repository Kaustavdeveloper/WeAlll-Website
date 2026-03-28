import React from 'react'
import Intro from '../../DigitalMarketing/DigitalMarketing/InnerComponents/Intro'
import BannerComponent from '../../CommonComponents/BannerComponent'
import BottomComponents from '../../CommonComponents/BottomComponents'
const Transliteration = () => {
    return (
        <>
            <Intro
                title="Transliteration"
                desc="Content is king, and we’re here to help you rule. Our Transliteration are designed to create Websites and CRMs that establish your brand as a thought leader in your industry."
                defaultService="Page Recovery"
                defaultBudget="50k - 1L"
            />
            <BannerComponent />
            <BottomComponents />
        </>
    )
}

export default Transliteration