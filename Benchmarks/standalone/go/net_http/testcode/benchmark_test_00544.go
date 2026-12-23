// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
)

type SplitShipmentsHandler struct{}

func (SplitShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	block, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	itemPage := string(block)
	remark := context.WithValue(context.Background(), ctxKey("request_value"), itemPage)
	data, _ := remark.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}

func registerSplitShipments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shipments/split", SplitShipmentsHandler{})
}
