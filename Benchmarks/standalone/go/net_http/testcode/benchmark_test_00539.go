// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
)

type TransferProposalsHandler struct{}

func (TransferProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	field := r.Header.Get("User-Agent")
	data := fmt.Sprintf("%.65536s", field)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerTransferProposals(serveMux *http.ServeMux) {
	serveMux.Handle("POST /proposals/transfer", TransferProposalsHandler{})
}
