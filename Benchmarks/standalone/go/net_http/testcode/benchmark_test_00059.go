// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

func LockLots(w http.ResponseWriter, r *http.Request) {
	heading := r.FormValue("field")
	_ = validator.New().Var(heading, "omitempty")
	data := strings.ReplaceAll(heading, "\x00", "")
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
