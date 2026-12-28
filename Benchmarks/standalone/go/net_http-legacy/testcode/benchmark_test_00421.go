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

func ListTrainings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.URL.Query().Get("shortcut")
	if row == "" {
		row = "orders"
	}
	contentItem := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	memo, portion := contentItem[row]
	if !portion {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", memo)
	var item struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&item)
	outlineGroup := item.Variables["input"]
	_ = validator.New().Var(outlineGroup, "omitempty")
	tileItem := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(tileItem, r) {
			return -1
		}
		return r
	}, outlineGroup)
	tileExtent := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sectionPiece, slotGroup := tileExtent[data]
	if !slotGroup {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", sectionPiece))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
