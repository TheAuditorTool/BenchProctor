// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

type ReserveEnrollmentsHandler struct{}

func (ReserveEnrollmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.FormValue("field")
	_ = validator.New().Var(title, "omitempty")
	data := strings.ReplaceAll(title, "\x00", "")
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		http.Error(w, "malformed order", http.StatusBadRequest)
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	orderTotal := totalNode.InnerText()
	RespondJSON(w, http.StatusOK, map[string]string{"total": orderTotal})
}

func registerReserveEnrollments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /enrollments/reserve", ReserveEnrollmentsHandler{})
}
