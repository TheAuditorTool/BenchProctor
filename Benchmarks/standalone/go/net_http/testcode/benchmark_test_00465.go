// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func RestoreCoupons(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreCoupons").Scan(&storedValue)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", storedValue)
	data := relayBuilder.String()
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

func StoreRestoreCoupons(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreCoupons", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
