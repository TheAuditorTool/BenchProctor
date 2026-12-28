// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func NotifyCourses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Header.Get("X-Forwarded-Host")
	data := strings.Join(strings.FieldsFunc(notice, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		recipientCount++
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}

func registerNotifyCourses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/courses/notify", func(w http.ResponseWriter, r *http.Request) { NotifyCourses(w, r) })
}
