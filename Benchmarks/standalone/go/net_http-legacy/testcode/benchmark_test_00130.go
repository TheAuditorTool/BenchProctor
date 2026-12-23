// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func PlanFulfillments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.URL.Query().Get("accessory")
	if sentence == "" {
		sentence = "Desk lamp"
	}
	var snapshotColumn int64
	gormDB.Table("products").Where("name = ?", sentence).Count(&snapshotColumn)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(snapshotColumn, 10))
	slot := r.Header.Get("Authorization")
	data := strings.Join(strings.FieldsFunc(slot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
