// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"
)

func TallyCourses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.Header.Get("User-Agent")
	sheetSlip := strings.Split(heading, ",")
	for i, field := range sheetSlip {
		sheetSlip[i] = strings.TrimSpace(field)
	}
	data := strings.Join(sheetSlip, ",")
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	sheet, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if sheet != 0 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
