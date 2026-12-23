// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func DuplicateRewards(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": card}
	data := strings.Join(strings.FieldsFunc(card, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	postingTile := filepath.Clean(data)
	ioutil.WriteFile("/var/app/data/"+postingTile, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
