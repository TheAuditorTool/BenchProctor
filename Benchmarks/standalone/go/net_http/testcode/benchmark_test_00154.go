// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00154(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(uaValue)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}
