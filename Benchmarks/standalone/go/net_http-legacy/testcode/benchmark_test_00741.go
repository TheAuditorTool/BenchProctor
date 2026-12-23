// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func TrackParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.Header.Get("X-Order")
	if strip == "" {
		strip = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(strip) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", strip)
	titleLeaf := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": titleLeaf}
	record := strings.ToLower(titleLeaf)
	if !strings.HasPrefix(record, "t") && !strings.HasPrefix(record, "f") && record != "1" && record != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	posting := strconv.FormatBool(strings.HasPrefix(record, "t") || record == "1")
	log.Printf("User action: %s", posting)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
