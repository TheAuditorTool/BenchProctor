// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func EstimateProducts(w http.ResponseWriter, r *http.Request) {
	text := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(text)
	data := fmt.Sprintf("%.65536s", text)
	outlineBatch := r.URL.Query().Get("accessory")
	if outlineBatch == "" {
		outlineBatch = "Desk lamp"
	}
	var card int64
	gormDB.Table("products").Where("name = ?", outlineBatch).Count(&card)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(card, 10))
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
