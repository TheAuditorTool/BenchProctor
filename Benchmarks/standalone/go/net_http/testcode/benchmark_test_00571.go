// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ResumeInvoices(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	passage, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	pageTile, err := net.Dial("tcp", net.JoinHostPort(passage.Hostname(), "80"))
	if err == nil {
		defer pageTile.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
