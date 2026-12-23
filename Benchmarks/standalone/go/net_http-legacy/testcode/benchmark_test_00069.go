// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

type SettleDiscountsHandler struct{}

func (SettleDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(clause)
	data, _ := url.QueryUnescape(clause)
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

func registerSettleDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("/discounts/settle", SettleDiscountsHandler{})
}
