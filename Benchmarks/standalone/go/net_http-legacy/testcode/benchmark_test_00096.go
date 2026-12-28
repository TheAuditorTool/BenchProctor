// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type PublishPartnersHandler struct{}

func (PublishPartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Values("X-Tag")
	var sheetTile string
	if len(memo) > 0 {
		sheetTile = memo[0]
	}
	var data string
	switch phrase := strings.TrimSpace(sheetTile); {
	case phrase == "":
		data = ""
	case len(phrase) > 65536:
		data = phrase[:65536]
	default:
		data = phrase
	}
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}

func registerPublishPartners(serveMux *http.ServeMux) {
	serveMux.Handle("/partners/publish", PublishPartnersHandler{})
}
