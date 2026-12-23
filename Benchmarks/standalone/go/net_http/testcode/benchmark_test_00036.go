// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type ActivateProductsHandler struct{}

func (ActivateProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	block := r.Host
	_ = (&yaml.Node{}).Encode(block)
	cardTile := context.WithValue(context.Background(), ctxKey("request_value"), block)
	data, _ := cardTile.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode == nil {
		totalNode = &xmlquery.Node{Type: xmlquery.TextNode, Data: "0"}
	}
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}

func registerActivateProducts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /products/activate", ActivateProductsHandler{})
}
