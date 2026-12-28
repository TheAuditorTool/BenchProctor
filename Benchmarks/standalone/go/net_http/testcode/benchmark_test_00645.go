// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func RankMenus(w http.ResponseWriter, r *http.Request) {
	memo := r.Host
	data := strings.Join(strings.FieldsFunc(memo, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
