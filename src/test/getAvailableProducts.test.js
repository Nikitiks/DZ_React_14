import { describe, expect, it } from "vitest";
import getAvailableProducts from "../components/getAvailableProducts";

const products = [
  { name: "Laptop", price: 999.99, inStock: true, rating: 5 },
  { name: "Smartphone", price: 699.99, inStock: true, rating: 4 },
  { name: "Headphones", price: 149.99, inStock: false, rating: 3 },
  { name: "Tablet", price: 399.99, inStock: true, rating: 4 },
  { name: "Smartwatch", price: 299.99, inStock: true, rating: 3 },
  { name: "Wireless Mouse", price: 49.99, inStock: false, rating: 2 },
  { name: "Mechanical Keyboard", price: 129.99, inStock: true, rating: 5 },
];


describe("getAvailableProducts", ()=>{
    it("исключить товары с inStock = false", ()=>{

        expect(getAvailableProducts(products,null).every(product => product.inStock)).toBe(true);
    });
    it("фильтрация по цене", ()=>{
        const options = {minPrice: 500};

        expect(getAvailableProducts(products,options).every(product => product.price >= options.minPrice)).toBe(true);
    });
    it("сортировка по возврастанию цены", ()=>{
        const options = {sortBy: "price"};

        const sort = getAvailableProducts(products,options);
        const isSort = sort.every((product,i,arr) => i === 0 || product.price >= arr[i-1].price);

        expect(isSort).toBe(true);
    });
    it("возврат null если передан пустой массив", ()=>{

        const arr = [];

        expect(getAvailableProducts(arr)).toBeNull();
    });
})