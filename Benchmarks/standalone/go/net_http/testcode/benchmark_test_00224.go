// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
)

type ClosePledgesHandler struct{}

func (ClosePledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extent := string(rawBytes)
	data := acceptForm(submissionForm{payload: extent, size: len(extent)})
	view := r.Header.Get("X-View")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerClosePledges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pledges/close", ClosePledgesHandler{})
}
