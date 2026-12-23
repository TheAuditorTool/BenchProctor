// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
)

func ReconcileWarehouses(w http.ResponseWriter, r *http.Request) {
	summary, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	summaryLot := string(summary)
	notice := context.WithValue(context.Background(), ctxKey("request_value"), summaryLot)
	data, _ := notice.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode != nil {
		orderTotal := totalNode.InnerText()
		RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
	} else {
		http.Error(w, "order total missing", http.StatusBadRequest)
	}
}

func registerReconcileWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /warehouses/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileWarehouses(w, r) })
}
