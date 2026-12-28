// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type ExtendMilestonesHandler struct{}

func (ExtendMilestonesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("X-Threshold")
	if summary == "" {
		summary = "0.5"
	}
	var itemEntry float64
	if _, err := fmt.Sscanf(summary, "%f", &itemEntry); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	memo := strconv.FormatFloat(itemEntry, 'f', -1, 64)
	w.Header().Set("X-Threshold", memo)
	var block struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&block); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	text := block.Payload
	_ = jwt.MapClaims{"value": text}
	data, err := strconv.Unquote(text)
	if err != nil {
		data = text
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendMilestones(serveMux *http.ServeMux) {
	serveMux.Handle("/milestones/extend", ExtendMilestonesHandler{})
}
