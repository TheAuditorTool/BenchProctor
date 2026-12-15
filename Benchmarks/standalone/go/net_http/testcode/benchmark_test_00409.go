// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
)

func DetailFulfillments(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(tagHeader)
	data := draftBuf.String()
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
