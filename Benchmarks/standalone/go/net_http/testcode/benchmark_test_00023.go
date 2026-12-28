// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReopenSubscriptions(w http.ResponseWriter, r *http.Request) {
	element := r.Header.Get("X-Theme")
	if element == "" {
		element = "classic"
	}
	partRow := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !partRow.MatchString(element) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(element) + ">; rel=\"self\"")
	posting, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	clauseStack := posting.Value
	_ = (&yaml.Node{}).Encode(clauseStack)
	convertField := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(convertField, clauseStack)
	panelField := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !panelField.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerReopenSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /subscriptions/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenSubscriptions(w, r) })
}
