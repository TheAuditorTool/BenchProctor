// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func BenchmarkTest00069(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	capture := func() string { return strings.TrimSpace(multipartValue) }
	data := capture()
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
