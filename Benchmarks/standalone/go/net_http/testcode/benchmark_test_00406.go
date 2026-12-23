// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewWarranties(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": notice})
	orderDoc, err := xmlquery.Parse(strings.NewReader(notice))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}
