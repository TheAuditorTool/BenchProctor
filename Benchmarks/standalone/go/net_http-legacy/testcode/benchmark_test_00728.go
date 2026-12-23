// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

func RestoreWishlists(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	record := r.Header.Get("X-Order")
	if record == "" {
		record = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(record) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", record)
	blockLeaf := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": blockLeaf}
	log.Printf("User action: %s", blockLeaf)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreWishlists(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/wishlists/restore", func(w http.ResponseWriter, r *http.Request) { RestoreWishlists(w, r) })
}
