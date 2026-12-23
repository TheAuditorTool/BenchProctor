// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UpdatePackages(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	slot := strings.Split(headerValue, ",")
	for i, textStack := range slot {
		slot[i] = strings.TrimSpace(textStack)
	}
	data := strings.Join(slot, ",")
	topic := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !topic.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}
