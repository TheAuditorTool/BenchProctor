// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReconcileItinerariesHandler struct{}

func (ReconcileItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	splitFields := strings.Split(pathValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerReconcileItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("POST /itineraries/reconcile/{id}", ReconcileItinerariesHandler{})
}
