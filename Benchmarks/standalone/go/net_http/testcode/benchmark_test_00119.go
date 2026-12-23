// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
)

func BatchPurchases(w http.ResponseWriter, r *http.Request) {
	topic, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	slotUnit := string(topic)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", slotUnit)
	data := relayBuilder.String()
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
