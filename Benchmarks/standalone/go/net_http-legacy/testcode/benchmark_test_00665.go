// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"net/url"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func ConfirmItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.URL.Query().Get("year")
	if sentence == "" {
		sentence = "2026"
	}
	var tileUnit int
	if _, err := fmt.Sscanf(sentence, "%d", &tileUnit); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	row := strconv.Itoa(tileUnit)
	w.Header().Set("Link", "</reports?year=" + url.QueryEscape(row) + ">; rel=\"self\"")
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = validator.New().Var(cookieValue, "omitempty")
	detail, _ := hex.DecodeString(cookieValue)
	data := string(detail)
	var topic int
	if _, err := fmt.Sscanf(data, "%d", &topic); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	sampleEntry := strconv.Itoa(topic)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", sampleEntry).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
