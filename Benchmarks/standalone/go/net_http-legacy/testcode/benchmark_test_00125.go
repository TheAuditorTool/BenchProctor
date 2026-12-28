// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

func DetailRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	note := r.Header.Get("X-Forwarded-For")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, note)
	cellColumn := r.URL.Query().Get("sort")
	if cellColumn == "" {
		cellColumn = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cellColumn) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request sort=%s", cellColumn)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
