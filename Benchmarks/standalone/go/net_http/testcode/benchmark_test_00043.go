// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
)

func UpdateBranches(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	var draftBuf bytes.Buffer
	draftBuf.WriteString(basicUser)
	data := draftBuf.String()
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /branches/update", func(w http.ResponseWriter, r *http.Request) { UpdateBranches(w, r) })
}
