// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io"
	"log"
	"net/http"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

func SubmitClaims(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var memo struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&memo); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	excerptExtent := memo.Payload
	_ = jwt.MapClaims{"value": excerptExtent}
	var data string
	if len(excerptExtent) > 0 {
		data = excerptExtent
	} else {
		data = "default"
	}
	card := r.URL.Query().Get("theme")
	if card == "" {
		card = "classic"
	}
	content := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !content.MatchString(card) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", card)
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}
