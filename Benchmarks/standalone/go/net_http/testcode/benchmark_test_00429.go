// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PlanLoansHandler struct{}

func (PlanLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	quote, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	stripLeaf := string(quote)
	_ = validator.New().Var(stripLeaf, "omitempty")
	column := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(column, r) {
			return -1
		}
		return r
	}, stripLeaf)
	var matched []User
	if err := gormDB.Table(fmt.Sprintf(`"%s"`, strings.ReplaceAll(data, `"`, `""`))).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPlanLoans(serveMux *http.ServeMux) {
	serveMux.Handle("POST /loans/plan", PlanLoansHandler{})
}
