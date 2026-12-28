// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type TransferPartnersHandler struct{}

func (TransferPartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	entry := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(entry)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(entry)[1]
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

func registerTransferPartners(serveMux *http.ServeMux) {
	serveMux.Handle("POST /partners/transfer", TransferPartnersHandler{})
}
