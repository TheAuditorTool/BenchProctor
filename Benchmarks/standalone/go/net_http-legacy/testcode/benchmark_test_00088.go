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

func LockBenefits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := strings.TrimPrefix(r.URL.Path, "/benefits/lock/")
	_ = (&yaml.Node{}).Encode(detail)
	memoSlip := strings.Split(detail, ",")
	data := strings.Join(memoSlip, " ")
	memo := r.Header.Get("X-Caller")
	if memo == "" {
		memo = "web"
	}
	text := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(memo, "****")
	w.Header().Set("Link", "</reports?caller=" + url.QueryEscape(text) + ">; rel=\"self\"")
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockBenefits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/benefits/lock/", func(w http.ResponseWriter, r *http.Request) { LockBenefits(w, r) })
}
