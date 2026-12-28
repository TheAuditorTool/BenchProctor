// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
)

func RescheduleInstallments(w http.ResponseWriter, r *http.Request) {
	panel := r.Header.Get("User-Agent")
	data := fmt.Sprintf("%.65536s", panel)
	var columnBatch int
	if _, err := fmt.Sscanf(data, "%d", &columnBatch); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	snapshotRow := strconv.Itoa(max(0, min(columnBatch, 2147483647)))
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(snapshotRow, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
