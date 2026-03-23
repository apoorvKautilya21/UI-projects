import React, { useState } from 'react';
import { ACCORDION_DATA } from '../utils/constants';
import AccordionItem from './AccordionItem';

export default function Accordion() {
  const [openAccordion, setOpenAccordion] = useState(0);

  return (
    <div className="flex flex-col gap-1 w-1/2 mx-auto mt-10">
      {ACCORDION_DATA.map((item, index) => (
        <AccordionItem key={index} title={item.title} content={item.content} openAccordion={openAccordion} setOpenAccordion={setOpenAccordion} index={index} />
      ))}
    </div>
  )
}

// npm install lucide-react
