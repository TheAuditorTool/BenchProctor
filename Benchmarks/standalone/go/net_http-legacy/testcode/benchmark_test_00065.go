// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type PrioritizePricesHandler struct{}

func (PrioritizePricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": detail}
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, detail)
	portionPart := r.URL.Query().Get("view")
	if portionPart == "" {
		portionPart = "summary"
	}
	topic := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !topic.MatchString(portionPart) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", portionPart)
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizePrices(serveMux *http.ServeMux) {
	serveMux.Handle("/prices/prioritize", PrioritizePricesHandler{})
}
