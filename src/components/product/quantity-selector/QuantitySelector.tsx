'use client';

import { useState } from "react";
import {  IoAddCircleOutline, IoRemoveCircleOutline } from "react-icons/io5";

interface Props {
    quantity: number;
    onQuantityChanged: (value: number) => void;
    }


export const QuantitySelector = ({quantity, onQuantityChanged}:Props) => {

    const onValueChanged = (value: number) => {
        if (quantity + value < 1) return;
        onQuantityChanged(quantity + value);
    }

  return (
    <div className="flex py-5">
        <button>
            <IoRemoveCircleOutline onClick={() => onValueChanged(-1)} size={25}/>
        </button>
        <span className="w-20 mx-3 px-5 py-2 bg-gray-200 text-center rounded-sm">{ quantity }</span>
        <button>
            <IoAddCircleOutline onClick={() => onValueChanged(+1)} size={25} className="rotate-180"/>
        </button>
      
    </div>
  )
}

export default QuantitySelector
