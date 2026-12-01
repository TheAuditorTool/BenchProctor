// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"net/http"
)

func BenchmarkTest00067(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	unpack := func(v string) (string, bool) { return v, v != "" }
	data, _ := unpack(multipartValue)
	apiToken := rand.Text()
	DB.Exec("INSERT INTO api_tokens (label, token) VALUES ($1, $2)", data, apiToken)
	RespondJSON(w, http.StatusOK, map[string]string{"token": apiToken})
}
