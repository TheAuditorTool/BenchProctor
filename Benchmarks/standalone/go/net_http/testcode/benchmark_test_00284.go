// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type PlanReturnsHandler struct{}

func (PlanReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var block struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&block); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	partGroup := block.Item.Value
	_ = (&yaml.Node{}).Encode(partGroup)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(partGroup)[1]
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

func registerPlanReturns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /returns/plan", PlanReturnsHandler{})
}
