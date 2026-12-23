// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

type SubmitCategoriesHandler struct{}

func (SubmitCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var remark string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SubmitCategories").Scan(&remark)
	data := strings.Join(strings.FieldsFunc(remark, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	summarySlip, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer summarySlip.Close()
	rows, err := summarySlip.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/submit", SubmitCategoriesHandler{})
	serveMux.Handle("POST /categories/submit/draft", StoreSubmitCategoriesHandler{})
}

type StoreSubmitCategoriesHandler struct{}

func (StoreSubmitCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	segment := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SubmitCategories", segment); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
