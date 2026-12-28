// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SubmitRewards(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(segment)
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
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
