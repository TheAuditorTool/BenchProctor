// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

type UpdateMilestonesHandler struct{}

func (UpdateMilestonesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	fragmentRecord := caption.Value
	_ = (&yaml.Node{}).Encode(fragmentRecord)
	data := fmt.Sprintf("%.65536s", fragmentRecord)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerUpdateMilestones(serveMux *http.ServeMux) {
	serveMux.Handle("/milestones/update", UpdateMilestonesHandler{})
}
