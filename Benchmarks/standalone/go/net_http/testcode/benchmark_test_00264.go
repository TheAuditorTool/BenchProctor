// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SummarizeSubscriptions(w http.ResponseWriter, r *http.Request) {
	block := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(block)
	var data string
	switch rowPanel := strings.TrimSpace(block); {
	case rowPanel == "":
		data = ""
	case len(rowPanel) > 65536:
		data = rowPanel[:65536]
	default:
		data = rowPanel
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
	if shippingProfile.Address == nil {
		shippingProfile.Address = &struct{ City string `json:"city"` }{}
	}
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}
