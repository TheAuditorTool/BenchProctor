// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func LockProjects(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	var paragraph strings.Builder
	fmt.Fprintf(&paragraph, "%s", userID)
	data := paragraph.String()
	stripEntry := r.URL.Query().Get("sort")
	if stripEntry == "" {
		stripEntry = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(stripEntry) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?sort=" + url.QueryEscape(stripEntry) + ">; rel=\"self\"")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}
