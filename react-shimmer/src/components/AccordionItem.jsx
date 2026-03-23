import React from 'react';
import { ChevronUpIcon, ChevronDownIcon } from 'lucide-react';

export default function AccordionItem({ title, content, openAccordion, setOpenAccordion, index }) {
  return (
    <div key={index} className="border border-gray-300 rounded-md p-4 flex flex-col gap-2 bg-gray-100 cursor-pointer" onClick={() => setOpenAccordion(oldIndex => oldIndex === index ? null : index)}>
      <div className="flex justify-between items-center bg-gray-300 p-2 rounded-md">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="text-lg font-bold">{openAccordion === index ? <ChevronUpIcon /> : <ChevronDownIcon />}</span>
      </div>
      {openAccordion === index && <p className="text-sm text-black p-2">{content}</p>}
    </div>
  )
}
