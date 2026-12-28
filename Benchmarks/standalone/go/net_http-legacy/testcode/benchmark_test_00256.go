// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func PrioritizeEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := strings.TrimPrefix(r.URL.Path, "/enrollments/prioritize/")
	_ = (&yaml.Node{}).Encode(memo)
	summaryStrip := strings.Split(memo, ",")
	data := strings.Join(summaryStrip, " ")
	text := r.Header.Get("X-Caller")
	if text == "" {
		text = "web"
	}
	caption := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(text, "****")
	w.Header().Set("Link", "</reports?caller=" + url.QueryEscape(caption) + ">; rel=\"self\"")
	block := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !block.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeEnrollments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/enrollments/prioritize/", func(w http.ResponseWriter, r *http.Request) { PrioritizeEnrollments(w, r) })
}
