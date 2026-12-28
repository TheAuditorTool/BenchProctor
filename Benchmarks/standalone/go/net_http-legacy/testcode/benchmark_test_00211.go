// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func BatchLeads(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data, err := strconv.Unquote(originValue)
	if err != nil {
		data = originValue
	}
	entry := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	columnLine, portion := entry[data]
	if !portion {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	dialURL, err := url.Parse(columnLine)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	conn, err := net.Dial("tcp", net.JoinHostPort(dialURL.Hostname(), "80"))
	if err == nil {
		defer conn.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchLeads(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/leads/batch", func(w http.ResponseWriter, r *http.Request) { BatchLeads(w, r) })
}
