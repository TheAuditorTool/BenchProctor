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

func PlanPrograms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := fmt.Sprintf("%.65536s", originValue)
	field := r.Header.Get("X-Monitor")
	if field == "" {
		field = "status"
	}
	listingSlip := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	caption, remark := listingSlip[field]
	if !remark {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	portion := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if blockBatch, err := portion.Head(caption); err == nil {
		blockBatch.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(blockBatch.StatusCode))
	}
	quote := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	elementUnit, tileSheet := quote[data]
	if !tileSheet {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	dialURL, err := url.Parse(elementUnit)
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
