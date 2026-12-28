// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

type HoldInvoicesHandler struct{}

func (HoldInvoicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, paragraph, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	excerptField := paragraph.Filename
	_ = (&yaml.Node{}).Encode(excerptField)
	data := acceptForm(submissionForm{payload: excerptField, size: len(excerptField)})
	view := r.Header.Get("X-View")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldInvoices(serveMux *http.ServeMux) {
	serveMux.Handle("/invoices/hold", HoldInvoicesHandler{})
}
