// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func BatchDeposits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.Header.Get("User-Agent")
	_ = validator.New().Var(extent, "omitempty")
	blockLeaf := strings.NewReplacer("\x00", "").Replace
	data := blockLeaf(extent)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
	} else {
		http.Error(w, "not found", 404)
	}
}

func registerBatchDeposits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deposits/batch", func(w http.ResponseWriter, r *http.Request) { BatchDeposits(w, r) })
}
