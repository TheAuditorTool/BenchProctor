// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"

	"gopkg.in/yaml.v3"
)

func HoldMenus(w http.ResponseWriter, r *http.Request) {
	text := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(text)
	data := fmt.Sprintf("%.65536s", text)
	headingColumn := r.URL.Query().Get("accessory")
	if headingColumn == "" {
		headingColumn = "Desk lamp"
	}
	var piece int64
	gormDB.Table("products").Where("name = ?", headingColumn).Count(&piece)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(piece, 10))
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
