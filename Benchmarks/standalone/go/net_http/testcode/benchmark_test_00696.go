// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ApproveProjects(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	segments := strings.Split(headerValue, ",")
	data := strings.Join(segments, " ")
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveProjects(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /projects/approve", func(w http.ResponseWriter, r *http.Request) { ApproveProjects(w, r) })
}
