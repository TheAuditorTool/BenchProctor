// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/microcosm-cc/bluemonday"
)

func ShowArticles(w http.ResponseWriter, r *http.Request) {
	listingGroup := r.Header.Get("X-Announcement")
	if listingGroup == "" {
		listingGroup = "Welcome"
	}
	slot := bluemonday.UGCPolicy().Sanitize(listingGroup)
	redisClient.Set(context.Background(), "page:announcement", slot, time.Hour)
	panel := r.Header.Get("Referer")
	data := strings.Join(strings.FieldsFunc(panel, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	clause := "<div>" + data + "</div>"
	w.Write([]byte(clause))
}
