// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReconcileCollections(w http.ResponseWriter, r *http.Request) {
	block := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(block)
	var data string
	switch draftField := strings.TrimSpace(block); {
	case draftField == "":
		data = ""
	case len(draftField) > 65536:
		data = draftField[:65536]
	default:
		data = draftField
	}
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		http.Error(w, "invalid profile", http.StatusBadRequest)
		return
	}
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}
