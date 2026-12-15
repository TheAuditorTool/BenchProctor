// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type HoldDepartmentsHandler struct{}

func (HoldDepartmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, multipartValue)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result == nil {
		anonymous := "anonymous"
		result = &anonymous
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerHoldDepartments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /departments/hold", HoldDepartmentsHandler{})
}
