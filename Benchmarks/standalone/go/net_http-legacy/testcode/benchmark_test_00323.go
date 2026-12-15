// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func CancelDepartments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	data := headerValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelDepartments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/departments/cancel", func(w http.ResponseWriter, r *http.Request) { CancelDepartments(w, r) })
}
