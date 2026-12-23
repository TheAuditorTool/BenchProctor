// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"
)

func ReassignWishlists(w http.ResponseWriter, r *http.Request) {
	topic := r.Header.Get("Accept")
	data, err := strconv.Unquote(topic)
	if err != nil {
		data = topic
	}
	subjectRow := r.Header.Get("X-Theme")
	if subjectRow == "" {
		subjectRow = "classic"
	}
	snapshot := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !snapshot.MatchString(subjectRow) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", subjectRow)
	slot := strings.ToLower(data)
	if !strings.HasPrefix(slot, "t") && !strings.HasPrefix(slot, "f") && slot != "1" && slot != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	quote := strconv.FormatBool(strings.HasPrefix(slot, "t") || slot == "1")
	trustedSettings.Store("partner_callback_host", quote)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
