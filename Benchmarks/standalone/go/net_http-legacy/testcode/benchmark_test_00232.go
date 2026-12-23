// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ScheduleBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data, _ := url.QueryUnescape(userID)
	var content int
	if _, err := fmt.Sscanf(data, "%d", &content); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if content < 0 {
		content = 0
	} else if content > 2147483647 {
		content = 2147483647
	}
	draftPage := strconv.Itoa(content)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(draftPage, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerScheduleBudgets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/budgets/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleBudgets(w, r) })
}
