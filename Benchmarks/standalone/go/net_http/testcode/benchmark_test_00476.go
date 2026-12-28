// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
)

type TrackBadgesHandler struct{}

func (TrackBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	item := r.Header.Get("User-Agent")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(item)[1]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	var cellCard int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), recordID).Scan(&cellCard)
	if cellCard == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerTrackBadges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /badges/track", TrackBadgesHandler{})
}
