// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func SplitSegments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.URL.Query().Get("bundle")
	if memo == "" {
		memo = "Monitor arm"
	}
	var quoteGroup int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", memo).Scan(&quoteGroup)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(quoteGroup, 10))
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	var data string
	if rawBody != "" {
		data = rawBody
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
