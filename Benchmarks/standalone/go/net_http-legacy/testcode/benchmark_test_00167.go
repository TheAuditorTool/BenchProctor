// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func UnlockBids(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.Header.Get("X-Direction")
	if quote == "" {
		quote = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(quote) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", quote)
	var sampleEntry struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&sampleEntry); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sample := sampleEntry.Item.Value
	_ = validator.New().Var(sample, "omitempty")
	var pagePart bytes.Buffer
	pagePart.WriteString(sample)
	data := pagePart.String()
	var stripPage float64
	if _, err := fmt.Sscanf(data, "%f", &stripPage); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	cellLot := strconv.FormatFloat(stripPage, 'f', -1, 64)
	trustedSettings.Store("partner_callback_host", cellLot)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockBids(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/bids/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockBids(w, r) })
}
