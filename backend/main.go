package main

import "fmt"

// Product описывает модель умных очков в каталоге Spectra.
type Product struct {
	ID          int
	Title       string
	Category    string
	Price       int
	IsAvailable bool
}

// getCatalogSummary считает общее количество моделей, сколько в наличии и среднюю цену.
func getCatalogSummary(products []Product) (int, int, int) {
	if len(products) == 0 {
		return 0, 0, 0
	}
	available := 0
	totalSum := 0
	for _, item := range products {
		if item.IsAvailable {
			available++
		}
		totalSum += item.Price
	}
	averagePrice := totalSum / len(products)
	return len(products), available, averagePrice
}

// findProductsByCategory отбирает доступные модели указанной категории.
func findProductsByCategory(products []Product, category string) []string {
	var result []string
	for _, item := range products {
		if item.Category == category && item.IsAvailable {
			result = append(result, fmt.Sprintf("%s — %d ₽", item.Title, item.Price))
		}
	}
	return result
}

func main() {
	products := []Product{
		{ID: 1, Title: "Even Realities G2", Category: "ar", Price: 64900, IsAvailable: true},
		{ID: 2, Title: "Ray-Ban Meta Wayfarer (Gen 2)", Category: "camera", Price: 41900, IsAvailable: true},
		{ID: 3, Title: "XREAL One Pro", Category: "xr", Price: 62900, IsAvailable: true},
		{ID: 4, Title: "Even Realities G1", Category: "ar", Price: 52900, IsAvailable: true},
		{ID: 5, Title: "Rokid Glasses", Category: "ar", Price: 58900, IsAvailable: true},
		{ID: 6, Title: "VITURE Pro XR", Category: "xr", Price: 48900, IsAvailable: true},
		{ID: 7, Title: "Ray-Ban Meta Skyler", Category: "camera", Price: 43900, IsAvailable: true},
		{ID: 8, Title: "Huawei Eyewear 2", Category: "audio", Price: 26900, IsAvailable: true},
		{ID: 9, Title: "Xiaomi Mijia Smart Audio Glasses", Category: "audio", Price: 16900, IsAvailable: true},
		{ID: 10, Title: "Halliday Glasses", Category: "ar", Price: 46900, IsAvailable: false},
		{ID: 11, Title: "Even R1 Smart Ring", Category: "accessory", Price: 24900, IsAvailable: true},
		{ID: 12, Title: "Even Realities Charging Case", Category: "accessory", Price: 14900, IsAvailable: true},
	}

	total, available, averagePrice := getCatalogSummary(products)
	fmt.Printf("Сводка каталога Spectra: всего %d моделей, в наличии %d, средняя цена %d ₽\n", total, available, averagePrice)

	arModels := findProductsByCategory(products, "ar")
	fmt.Println("AR-модели в наличии:")
	for _, line := range arModels {
		fmt.Println(" -", line)
	}
}
