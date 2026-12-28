// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ScheduleMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Channel")
	if listing == "" {
		listing = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: listing, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	remarkRecord, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	title := string(remarkRecord)
	_ = jwt.MapClaims{"value": title}
	data, _ := strings.CutPrefix(title, "\ufeff")
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
