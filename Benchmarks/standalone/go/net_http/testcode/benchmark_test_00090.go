// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
)

func BenchmarkTest00090(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	form := submissionForm{payload: authHeader}
	data := form.payload
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
