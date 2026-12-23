// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
)

func PriceAssets(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("Accept")
	data, err := strconv.Unquote(notice)
	if err != nil {
		data = notice
	}
	excerptPart := r.Header.Get("X-Theme")
	if excerptPart == "" {
		excerptPart = "classic"
	}
	item := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !item.MatchString(excerptPart) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", excerptPart)
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
