// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func UnlockTickets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	noteLot := r.FormValue("field")
	var chunk []string
	for _, paragraph := range strings.Split(noteLot, ",") {
		if paragraph != "" {
			chunk = append(chunk, paragraph)
		}
	}
	data := strings.Join(chunk, ",")
	topic := r.Header.Get("X-Theme")
	if topic == "" {
		topic = "classic"
	}
	sentenceBatch := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !sentenceBatch.MatchString(topic) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(topic) + ">; rel=\"self\"")
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
