// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ShowPeriods(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := strings.ReplaceAll(originValue, "\x00", "")
	upstreamBase, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}

func registerShowPeriods(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/periods/show", func(w http.ResponseWriter, r *http.Request) { ShowPeriods(w, r) })
}
