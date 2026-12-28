// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeOrders(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Landing")
	if heading == "" {
		heading = "home"
	}
	contentColumn := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	panel, sample := contentColumn[heading]
	if !sample {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Landing", panel)
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	data, err := strconv.Unquote(acceptValue)
	if err != nil {
		data = acceptValue
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
