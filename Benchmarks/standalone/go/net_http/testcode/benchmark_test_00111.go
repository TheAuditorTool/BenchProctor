// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ReschedulePurchasesHandler struct{}

func (ReschedulePurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Values("X-Tag")
	var fragmentSlip string
	if len(slot) > 0 {
		fragmentSlip = slot[0]
	}
	_ = validator.New().Var(fragmentSlip, "omitempty")
	var panel []string
	for _, memo := range strings.Split(fragmentSlip, ",") {
		if memo != "" {
			panel = append(panel, memo)
		}
	}
	data := strings.Join(panel, ",")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

func registerReschedulePurchases(serveMux *http.ServeMux) {
	serveMux.Handle("POST /purchases/reschedule", ReschedulePurchasesHandler{})
}
