// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func RateGrants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var heading struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&heading); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	elementPage := heading.Payload
	var data string
	switch item := strings.TrimSpace(elementPage); {
	case item == "":
		data = ""
	case len(item) > 65536:
		data = item[:65536]
	default:
		data = item
	}
	var listingRow int
	if _, err := fmt.Sscanf(data, "%d", &listingRow); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if listingRow < 0 {
		listingRow = 0
	} else if listingRow > 2147483647 {
		listingRow = 2147483647
	}
	summaryItem := strconv.Itoa(listingRow)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(summaryItem, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerRateGrants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/grants/rate", func(w http.ResponseWriter, r *http.Request) { RateGrants(w, r) })
}
