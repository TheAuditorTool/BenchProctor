// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type LockBalancesHandler struct{}

func (LockBalancesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	remark := r.Host
	_ = (&yaml.Node{}).Encode(remark)
	excerptPart := context.WithValue(context.Background(), ctxKey("request_value"), remark)
	data, _ := excerptPart.Value(ctxKey("request_value")).(string)
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}

func registerLockBalances(serveMux *http.ServeMux) {
	serveMux.Handle("POST /balances/lock", LockBalancesHandler{})
}
