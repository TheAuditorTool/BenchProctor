// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ActivateRegistrations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var posting struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&posting); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	chunkRow := posting.Payload
	_ = jwt.MapClaims{"value": chunkRow}
	data := strings.TrimFunc(chunkRow, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	title := filepath.Join("/var/app/data", filepath.Base(data))
	ioutil.WriteFile(title, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
