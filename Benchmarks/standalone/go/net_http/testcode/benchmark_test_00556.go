// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ApproveDiscountsHandler struct{}

func (ApproveDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	text, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	outlinePage := text.Value
	_ = validator.New().Var(outlinePage, "omitempty")
	remark := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(remark, r) {
			return -1
		}
		return r
	}, outlinePage)
	section, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer section.Close()
	rows, err := section.Query(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /discounts/approve", ApproveDiscountsHandler{})
}
