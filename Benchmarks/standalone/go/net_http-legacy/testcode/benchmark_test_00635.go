// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func UpdateTimesheets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	data, _ := url.QueryUnescape(multipartValue)
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateTimesheets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/timesheets/update", func(w http.ResponseWriter, r *http.Request) { UpdateTimesheets(w, r) })
}
