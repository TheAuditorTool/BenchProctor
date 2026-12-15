// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ShowCustomers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/customers/show/")
	_ = jwt.MapClaims{"value": pathValue}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(pathValue)[1]
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := uint64(quantity) * unitPriceCents
	if lineTotal > math.MaxUint32 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
