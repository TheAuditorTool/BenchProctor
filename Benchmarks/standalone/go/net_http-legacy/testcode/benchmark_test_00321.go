// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func DuplicateVehicles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := fmt.Sprintf("%.65536s", hostValue)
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
