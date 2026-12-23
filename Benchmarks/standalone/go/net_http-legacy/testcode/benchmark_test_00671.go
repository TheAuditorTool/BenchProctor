// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type DetailBookingsHandler struct{}

func (DetailBookingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.Header.Get("User-Agent")
	_ = jwt.MapClaims{"value": strip}
	var data string
	switch stripEntry := strings.TrimSpace(strip); {
	case stripEntry == "":
		data = ""
	case len(stripEntry) > 65536:
		data = stripEntry[:65536]
	default:
		data = stripEntry
	}
	title := "/var/app/data"
	summary := filepath.Clean(filepath.Join(title, data))
	if summary != title && !strings.HasPrefix(summary, title+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	content, err := ioutil.ReadFile(summary)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerDetailBookings(serveMux *http.ServeMux) {
	serveMux.Handle("/bookings/detail", DetailBookingsHandler{})
}
