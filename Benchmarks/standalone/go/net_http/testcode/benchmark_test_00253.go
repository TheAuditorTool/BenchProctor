// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReassignSegmentsHandler struct{}

func (ReassignSegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": title})
	data := title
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
	if shippingProfile.Address != nil {
		shippingCity := shippingProfile.Address.City
		RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
	} else {
		http.Error(w, "shipping address missing", http.StatusBadRequest)
	}
}

func registerReassignSegments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /segments/reassign", ReassignSegmentsHandler{})
}
