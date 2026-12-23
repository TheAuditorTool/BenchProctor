// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ListPayments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, sample, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sheetStack := sample.Filename
	_ = (&yaml.Node{}).Encode(sheetStack)
	record := context.WithValue(context.Background(), ctxKey("request_value"), sheetStack)
	data, _ := record.Value(ctxKey("request_value")).(string)
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListPayments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payments/list", func(w http.ResponseWriter, r *http.Request) { ListPayments(w, r) })
}
