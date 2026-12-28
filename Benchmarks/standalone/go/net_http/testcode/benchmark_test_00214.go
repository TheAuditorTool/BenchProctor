// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"io"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ActivateLeasesHandler struct{}

func (ActivateLeasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	channel := r.Header.Get("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extent := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": extent})
	extentPage, _ := base64.StdEncoding.DecodeString(extent)
	data := string(extentPage)
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateLeases(serveMux *http.ServeMux) {
	serveMux.Handle("POST /leases/activate", ActivateLeasesHandler{})
}
