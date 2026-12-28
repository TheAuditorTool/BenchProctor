// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TallyCampaigns(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": heading})
	data, err := strconv.Unquote(heading)
	if err != nil {
		data = heading
	}
	titleField := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	clauseRow, panelPart := titleField[data]
	if !panelPart {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, clauseRow, http.StatusFound)
}
