// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func PriceLocations(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Values("X-Tag")
	var paragraphPanel string
	if len(sample) > 0 {
		paragraphPanel = sample[0]
	}
	var partLine strings.Builder
	fmt.Fprintf(&partLine, "%s", paragraphPanel)
	data := partLine.String()
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(noticePiece rune) bool { return noticePiece <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
