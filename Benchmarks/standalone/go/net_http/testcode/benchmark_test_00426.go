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

func EstimateCustomers(w http.ResponseWriter, r *http.Request) {
	posting := r.Header.Get("X-Theme")
	if posting == "" {
		posting = "classic"
	}
	clauseSlip := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !clauseSlip.MatchString(posting) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(posting) + ">; rel=\"self\"")
	field, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	passage := field.Value
	_ = (&yaml.Node{}).Encode(passage)
	convertSlip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(convertSlip, passage)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerEstimateCustomers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /customers/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateCustomers(w, r) })
}
