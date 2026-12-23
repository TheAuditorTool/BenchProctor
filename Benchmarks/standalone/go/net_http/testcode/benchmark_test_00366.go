// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
)

func RankPartners(w http.ResponseWriter, r *http.Request) {
	item := r.PathValue("id")
	data := fmt.Sprintf("%.65536s", item)
	outlinePage := r.Header.Get("X-Sort")
	if outlinePage == "" {
		outlinePage = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(outlinePage) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", outlinePage)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}
