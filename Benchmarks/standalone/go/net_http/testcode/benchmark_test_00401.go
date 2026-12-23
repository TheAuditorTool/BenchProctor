// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type ReassignDepositsHandler struct{}

func (ReassignDepositsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var topic struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&topic); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	detailBlock := topic.Item.Value
	_ = (&yaml.Node{}).Encode(detailBlock)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(detailBlock)[1]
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

func registerReassignDeposits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /deposits/reassign", ReassignDepositsHandler{})
}
