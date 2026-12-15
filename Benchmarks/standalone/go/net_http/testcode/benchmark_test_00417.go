// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func HoldVehicles(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	if !strings.HasPrefix(refererValue, "/") || strings.HasPrefix(refererValue, "//") || strings.ContainsRune(refererValue, '\\') || strings.IndexFunc(refererValue, func(ch rune) bool { return ch <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	processed := refererValue
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", processed))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
