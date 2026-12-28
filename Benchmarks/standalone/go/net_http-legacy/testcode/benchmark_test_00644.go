// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net"
	"net/http"
	"net/url"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func SettleShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := fmt.Sprintf("%.65536s", originValue)
	part := r.Header.Get("X-Monitor")
	if part == "" {
		part = "status"
	}
	itemEntry := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	entry, quote := itemEntry[part]
	if !quote {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	remark := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if captionUnit, err := remark.Head(entry); err == nil {
		captionUnit.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(captionUnit.StatusCode))
	}
	dialURL, err := url.Parse(data)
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

func registerSettleShifts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/shifts/settle", func(w http.ResponseWriter, r *http.Request) { SettleShifts(w, r) })
}
