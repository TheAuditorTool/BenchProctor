// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
)

func CloseReturns(w http.ResponseWriter, r *http.Request) {
	item, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	recordUnit := string(item)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", recordUnit)
	data := relayBuilder.String()
	block := strings.ToLower(data)
	if !strings.HasPrefix(block, "t") && !strings.HasPrefix(block, "f") && block != "1" && block != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	snapshot := strconv.FormatBool(strings.HasPrefix(block, "t") || block == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", snapshot); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /returns/close", func(w http.ResponseWriter, r *http.Request) { CloseReturns(w, r) })
}
