// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CancelBatches(w http.ResponseWriter, r *http.Request) {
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
	var summaryRecord int64
	gormDB.Table("products").Where("name = ?", page).Count(&summaryRecord)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(summaryRecord, 10))
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelBatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/batches/cancel", func(w http.ResponseWriter, r *http.Request) { CancelBatches(w, r) })
}
