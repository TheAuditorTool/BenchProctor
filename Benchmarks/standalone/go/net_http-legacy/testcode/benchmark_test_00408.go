// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

func ExtendPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Get("X-Campaign")
	if caption == "" {
		caption = "none"
	}
	elementLeaf := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(caption, "****")
	log.Printf("request campaign=%s", elementLeaf)
	multipartValue := r.FormValue("multipart_field")
	presentRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(presentRecord, multipartValue)
	posting := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", posting)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendPortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/portfolios/extend", func(w http.ResponseWriter, r *http.Request) { ExtendPortfolios(w, r) })
}
