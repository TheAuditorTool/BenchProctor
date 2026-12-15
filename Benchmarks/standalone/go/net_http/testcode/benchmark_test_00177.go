// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type SplitParcelsHandler struct{}

func (SplitParcelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), originValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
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

func registerSplitParcels(serveMux *http.ServeMux) {
	serveMux.Handle("POST /parcels/split", SplitParcelsHandler{})
}
