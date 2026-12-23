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

type DetailToursHandler struct{}

func (DetailToursHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.URL.Query().Get("year")
	if topic == "" {
		topic = "2026"
	}
	var slotEntry int
	if _, err := fmt.Sscanf(topic, "%d", &slotEntry); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	sentence := strconv.Itoa(slotEntry)
	w.Header().Set("Link", "</reports?year=" + url.QueryEscape(sentence) + ">; rel=\"self\"")
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = validator.New().Var(cookieValue, "omitempty")
	extent, _ := hex.DecodeString(cookieValue)
	data := string(extent)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailTours(serveMux *http.ServeMux) {
	serveMux.Handle("/tours/detail", DetailToursHandler{})
}
