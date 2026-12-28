// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UnlockInvoices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var data string
	switch snapshot := strings.TrimSpace(authHeader); {
	case snapshot == "":
		data = ""
	case len(snapshot) > 65536:
		data = snapshot[:65536]
	default:
		data = snapshot
	}
	paragraphRow := r.URL.Query().Get("ratio")
	if paragraphRow == "" {
		paragraphRow = "1.25"
	}
	var chunk float64
	if _, err := fmt.Sscanf(paragraphRow, "%f", &chunk); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	tile := strconv.FormatFloat(chunk, 'f', -1, 64)
	log.Printf("request ratio=%s", tile)
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockInvoices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/invoices/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockInvoices(w, r) })
}
