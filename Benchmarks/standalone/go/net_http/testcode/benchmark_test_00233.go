// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReviewTransfers(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	var data string
	switch trimmed := strings.TrimSpace(basicUser); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerReviewTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/review", func(w http.ResponseWriter, r *http.Request) { ReviewTransfers(w, r) })
}
