import { useState } from "react"

const useLocalStorage = (key, initialValue) => {
    const [storageData, setStorageData] = useState(() => {
        try {
            const savedData = localStorage.getItem(key)

            if (savedData) {
                return JSON.parse(savedData)
            }

            return initialValue
        } catch (error) {
            console.warn(`Ошибка чтения localStorage по ключу "${key}":`, error)
            return initialValue
        }
    })


    const setValue = (value) => {
        try {
            setStorageData(prevData => {
                const valueToStore = typeof value === 'function' ? value(prevData) : value

                if (!valueToStore || valueToStore.length === 0) {
                    localStorage.removeItem(key)
                } else {
                    localStorage.setItem(key, JSON.stringify(valueToStore))
                }

                return valueToStore
            })
        } catch (error) {
            console.warn(`Ошибка записи в localStorage по ключу "${key}":`, error)
        }
    }

    return [storageData, setValue]
}

export default useLocalStorage