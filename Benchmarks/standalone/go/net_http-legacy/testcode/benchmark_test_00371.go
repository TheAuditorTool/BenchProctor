// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func SummarizeExpenses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.Header.Get("Accept")
	_ = validator.New().Var(cell, "omitempty")
	var data string
	if cell != "" {
		data = cell
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Where("owner = ?", sessionUser(r)).Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeExpenses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/expenses/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeExpenses(w, r) })
}
