// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateCarriers(w http.ResponseWriter, r *http.Request) {
	posting := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": posting})
	data := posting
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
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}

func registerUpdateCarriers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /carriers/update", func(w http.ResponseWriter, r *http.Request) { UpdateCarriers(w, r) })
}
