// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"log"
	"net/http"
	"regexp"
	"strings"
)

func RateAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text := r.Header.Get("X-Forwarded-For")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, text)
	columnRow := r.URL.Query().Get("sort")
	if columnRow == "" {
		columnRow = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(columnRow) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request sort=%s", columnRow)
	fieldColumn, _ := template.New("view").Parse("{{.}}")
	var sectionGroup bytes.Buffer
	fieldColumn.Execute(&sectionGroup, data)
	w.Write(sectionGroup.Bytes())
}
