// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SubmitVendors(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	presentStrip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(presentStrip, basicUser)
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerSubmitVendors(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/vendors/submit", func(w http.ResponseWriter, r *http.Request) { SubmitVendors(w, r) })
}
