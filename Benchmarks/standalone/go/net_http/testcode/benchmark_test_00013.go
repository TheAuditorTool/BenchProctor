// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BatchPartners(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	splitFields := strings.Split(acceptValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerBatchPartners(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /partners/batch", func(w http.ResponseWriter, r *http.Request) { BatchPartners(w, r) })
}
