// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func ReviewShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.URL.Query().Get("accessory")
	if row == "" {
		row = "Desk lamp"
	}
	var outlineEntry int64
	gormDB.Table("products").Where("name = ?", row).Count(&outlineEntry)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(outlineEntry, 10))
	slot := r.Header.Get("Authorization")
	data := strings.Join(strings.FieldsFunc(slot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var sentence int
	if _, err := fmt.Sscanf(data, "%d", &sentence); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	part := strconv.Itoa(sentence)
	var matched []User
	if err := gormDB.Where("id = ?", part).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
