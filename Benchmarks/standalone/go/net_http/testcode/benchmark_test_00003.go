// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func DuplicateAllocations(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := acceptForm(submissionForm{payload: fieldValue, size: len(fieldValue)})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateAllocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /allocations/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateAllocations(w, r) })
}
