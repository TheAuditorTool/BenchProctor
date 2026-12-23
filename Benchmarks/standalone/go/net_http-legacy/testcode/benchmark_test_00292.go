// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TransferCategories(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.Header.Get("Origin")
	_ = validator.New().Var(paragraph, "omitempty")
	itemLine := strings.NewReplacer("\x00", "").Replace
	data := itemLine(paragraph)
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
