// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"
)

type PlanPromotionsHandler struct{}

func (PlanPromotionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	phrase, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	snapshotGroup := string(phrase)
	data := strings.TrimFunc(snapshotGroup, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerPlanPromotions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /promotions/plan", PlanPromotionsHandler{})
}
