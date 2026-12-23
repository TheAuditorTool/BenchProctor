// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RescheduleSubscriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passage := r.FormValue("field")
	_ = validator.New().Var(passage, "omitempty")
	data := strings.ReplaceAll(passage, "\x00", "")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}

func registerRescheduleSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/subscriptions/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleSubscriptions(w, r) })
}
