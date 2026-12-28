// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendFacilities(w http.ResponseWriter, r *http.Request) {
	passage := r.URL.Query().Get("order")
	if passage == "" {
		passage = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(passage) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?order=" + url.QueryEscape(passage) + ">; rel=\"self\"")
	stripLeaf := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": stripLeaf})
	data := strings.ReplaceAll(stripLeaf, "\x00", "")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerExtendFacilities(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /facilities/extend", func(w http.ResponseWriter, r *http.Request) { ExtendFacilities(w, r) })
}
