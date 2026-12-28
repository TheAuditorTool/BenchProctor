// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ResumePickupsHandler struct{}

func (ResumePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.URL.Query().Get("shortcut")
	if portion == "" {
		portion = "orders"
	}
	snapshotPart := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	item, row := snapshotPart[portion]
	if !row {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", item)
	var phrase struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&phrase)
	portionStack := phrase.Variables["input"]
	_ = validator.New().Var(portionStack, "omitempty")
	piece := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(piece, r) {
			return -1
		}
		return r
	}, portionStack)
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerResumePickups(serveMux *http.ServeMux) {
	serveMux.Handle("/pickups/resume", ResumePickupsHandler{})
}
