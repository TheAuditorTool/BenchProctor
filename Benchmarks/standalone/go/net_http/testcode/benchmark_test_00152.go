// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type SettleDonationsHandler struct{}

func (SettleDonationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	subject := r.Header.Values("X-Tag")
	var entryGroup string
	if len(subject) > 0 {
		entryGroup = subject[0]
	}
	_ = validator.New().Var(entryGroup, "omitempty")
	data := fmt.Sprintf("%.65536s", entryGroup)
	strip := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	memo, err := strip.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	memo.Body.Close()
	if memo.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleDonations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /donations/settle", SettleDonationsHandler{})
}
