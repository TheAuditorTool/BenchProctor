// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func EstimateLessons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := strings.TrimFunc(multipartValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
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
