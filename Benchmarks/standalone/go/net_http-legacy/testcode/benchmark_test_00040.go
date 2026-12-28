// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PrioritizeCarts(w http.ResponseWriter, r *http.Request) {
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
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	paragraph := r.Header.Get("X-Bundle")
	if paragraph == "" {
		paragraph = "Monitor arm"
	}
	var summarySheet int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", paragraph).Scan(&summarySheet)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(summarySheet, 10))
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
