// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
)

func ScheduleDeliveries(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(tagHeader)
	data := draftBuf.String()
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Secure-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
