// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
)

type ReserveBranchesHandler struct{}

func (ReserveBranchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sample := string(rawBytes)
	data := acceptForm(submissionForm{payload: sample, size: len(sample)})
	view := r.Header.Get("X-View")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveBranches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /branches/reserve", ReserveBranchesHandler{})
}
