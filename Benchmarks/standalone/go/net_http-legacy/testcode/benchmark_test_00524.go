// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func RateRegistrations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	presentPanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(presentPanel, authHeader)
	posting := data
	if len(posting) > 0 && strings.ContainsRune("=+-@\t\r", rune(posting[0])) {
		posting = "'" + posting
	}
	posting = `"` + strings.ReplaceAll(posting, `"`, `""`) + `"`
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + posting + ",active\r\n")
}

func registerRateRegistrations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/registrations/rate", func(w http.ResponseWriter, r *http.Request) { RateRegistrations(w, r) })
}
