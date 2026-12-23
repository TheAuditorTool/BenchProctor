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

func TransferStores(w http.ResponseWriter, r *http.Request) {
	block, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sampleBatch := string(block)
	var data string
	switch item := strings.TrimSpace(sampleBatch); {
	case item == "":
		data = ""
	case len(item) > 65536:
		data = item[:65536]
	default:
		data = item
	}
	var quote float64
	if _, err := fmt.Sscanf(data, "%f", &quote); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	notice := strconv.FormatFloat(quote, 'f', -1, 64)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", notice); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /stores/transfer", func(w http.ResponseWriter, r *http.Request) { TransferStores(w, r) })
}
