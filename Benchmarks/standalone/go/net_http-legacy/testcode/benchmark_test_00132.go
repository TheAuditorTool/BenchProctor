// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
)

type TrackWarrantiesHandler struct{}

func (TrackWarrantiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", forwardedHost)
	data := relayBuilder.String()
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{processed, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackWarranties(serveMux *http.ServeMux) {
	serveMux.Handle("/warranties/track", TrackWarrantiesHandler{})
}
