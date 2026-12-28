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

func PublishVouchers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var notice struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&notice); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sampleCard := notice.Payload
	_ = jwt.MapClaims{"value": sampleCard}
	var data string
	if len(sampleCard) > 0 {
		data = sampleCard
	} else {
		data = "default"
	}
	content := r.URL.Query().Get("theme")
	if content == "" {
		content = "classic"
	}
	memo := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !memo.MatchString(content) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", content)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerPublishVouchers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/vouchers/publish", func(w http.ResponseWriter, r *http.Request) { PublishVouchers(w, r) })
}
