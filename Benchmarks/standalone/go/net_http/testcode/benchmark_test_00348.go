// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type ListVouchersHandler struct{}

func (ListVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	posting := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(posting)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(posting)[1]
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}

func registerListVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vouchers/list", ListVouchersHandler{})
}
