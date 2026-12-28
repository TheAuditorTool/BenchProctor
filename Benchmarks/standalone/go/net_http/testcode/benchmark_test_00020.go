// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
)

func PriceDrivers(w http.ResponseWriter, r *http.Request) {
	var field struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&field); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	elementStrip := field.Item.Value
	data := strings.TrimFunc(elementStrip, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	requested, _ := strconv.Atoi(data)
	paragraph := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(paragraph)))
}
