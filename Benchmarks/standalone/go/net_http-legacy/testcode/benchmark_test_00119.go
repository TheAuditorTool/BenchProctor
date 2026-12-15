// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func CloseTours(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	segments := strings.Split(tagHeader, ",")
	data := strings.Join(segments, " ")
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
