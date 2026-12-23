// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeParcels(w http.ResponseWriter, r *http.Request) {
	summary := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": summary})
	orderDoc, err := xmlquery.Parse(strings.NewReader(summary))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode == nil {
		http.Error(w, "order total missing", http.StatusBadRequest)
		return
	}
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}
