// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ApprovePatients(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := strings.Join(strings.FieldsFunc(rawBody, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	page := r.Header.Get("X-Accessory")
	if page == "" {
		page = "Desk lamp"
	}
	var snapshotTile int64
	gormDB.Table("products").Where("name = ?", page).Count(&snapshotTile)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(snapshotTile, 10))
	var matched []User
	if err := gormDB.Table(fmt.Sprintf(`"%s"`, strings.ReplaceAll(data, `"`, `""`))).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
