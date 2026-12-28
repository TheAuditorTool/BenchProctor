// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ActivateInvoices(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(caption, "omitempty")
	partEntry := strings.Split(caption, ",")
	for i, field := range partEntry {
		partEntry[i] = strings.TrimSpace(field)
	}
	data := strings.Join(partEntry, ",")
	var note float64
	if _, err := fmt.Sscanf(data, "%f", &note); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	summary := strconv.FormatFloat(note, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": summary, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateInvoices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /invoices/activate", func(w http.ResponseWriter, r *http.Request) { ActivateInvoices(w, r) })
}
