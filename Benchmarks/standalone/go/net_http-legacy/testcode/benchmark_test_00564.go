// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RestorePledges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passage := r.Header.Values("X-Tag")
	var phraseUnit string
	if len(passage) > 0 {
		phraseUnit = passage[0]
	}
	_ = validator.New().Var(phraseUnit, "omitempty")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, phraseUnit)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}

func registerRestorePledges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/pledges/restore", func(w http.ResponseWriter, r *http.Request) { RestorePledges(w, r) })
}
