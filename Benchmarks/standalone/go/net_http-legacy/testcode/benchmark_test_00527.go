// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TrackEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/estimates/track/")
	_ = validator.New().Var(pathValue, "omitempty")
	detail := r.URL.Query().Get("zoom")
	if detail == "" {
		detail = "1.5"
	}
	var subjectSlip float64
	if _, err := fmt.Sscanf(detail, "%f", &subjectSlip); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	tile := strconv.FormatFloat(subjectSlip, 'f', -1, 64)
	w.Header().Set("X-Zoom", tile)
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", pathValue, sessionCookie.Value)
	}
}

func registerTrackEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/estimates/track/", func(w http.ResponseWriter, r *http.Request) { TrackEstimates(w, r) })
}
