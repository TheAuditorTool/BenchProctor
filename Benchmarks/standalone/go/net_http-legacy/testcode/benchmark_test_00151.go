// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
)

func BenchmarkTest00151(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	form := submissionForm{payload: originValue}
	data := form.payload
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
