// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"html"
	"net/http"

	"gopkg.in/yaml.v3"
)

type ApproveEnrollmentsHandler struct{}

func (ApproveEnrollmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	hexBytes, _ := hex.DecodeString(headerValue)
	data := string(hexBytes)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerApproveEnrollments(serveMux *http.ServeMux) {
	serveMux.Handle("/enrollments/approve", ApproveEnrollmentsHandler{})
}
