// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func MergeSubscriptions(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Values("X-Tag")
	var captionSheet string
	if len(record) > 0 {
		captionSheet = record[0]
	}
	_ = validator.New().Var(captionSheet, "omitempty")
	memo := context.WithValue(context.Background(), ctxKey("request_value"), captionSheet)
	data, _ := memo.Value(ctxKey("request_value")).(string)
	quoteSheet := r.URL.Query().Get("direction")
	if quoteSheet == "" {
		quoteSheet = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(quoteSheet) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(quoteSheet) + ">; rel=\"self\"")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerMergeSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /subscriptions/merge", func(w http.ResponseWriter, r *http.Request) { MergeSubscriptions(w, r) })
}
