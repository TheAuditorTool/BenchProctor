// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ScheduleTransfers(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Values("X-Tag")
	var postingSlip string
	if len(record) > 0 {
		postingSlip = record[0]
	}
	_ = validator.New().Var(postingSlip, "omitempty")
	row := context.WithValue(context.Background(), ctxKey("request_value"), postingSlip)
	data, _ := row.Value(ctxKey("request_value")).(string)
	caption := r.URL.Query().Get("direction")
	if caption == "" {
		caption = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(caption) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(caption) + ">; rel=\"self\"")
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerScheduleTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleTransfers(w, r) })
}
