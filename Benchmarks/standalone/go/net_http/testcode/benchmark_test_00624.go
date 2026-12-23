// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func PriceFacilities(w http.ResponseWriter, r *http.Request) {
	card := r.URL.Query().Get("bundle")
	if card == "" {
		card = "Monitor arm"
	}
	var memoCard int64
	gormDB.Table("products").Where("name = ?", card).Count(&memoCard)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(memoCard, 10))
	quote := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(quote)
	data := strings.Join(strings.FieldsFunc(quote, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	query := fmt.Sprintf("SELECT * FROM users ORDER BY %s", data)
	rows, err := DB.Query(query)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPriceFacilities(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /facilities/price", func(w http.ResponseWriter, r *http.Request) { PriceFacilities(w, r) })
}
