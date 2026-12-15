// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ConfirmCategoriesHandler struct{}

func (ConfirmCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": refererValue})
	data := strings.TrimFunc(refererValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	processed := data
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", processed, sessionCookie.Value)
	}
}

func registerConfirmCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/confirm", ConfirmCategoriesHandler{})
}
