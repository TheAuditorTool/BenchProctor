// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

type ReservePartnersHandler struct{}

func (ReservePartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.Header.Get("X-Forwarded-For")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, fragment)
	titleBatch := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !titleBatch.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}

func registerReservePartners(serveMux *http.ServeMux) {
	serveMux.Handle("/partners/reserve", ReservePartnersHandler{})
}
