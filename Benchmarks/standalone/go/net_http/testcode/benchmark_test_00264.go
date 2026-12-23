// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func TransferDeposits(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portion := string(rawBytes)
	_ = (&yaml.Node{}).Encode(portion)
	data := strings.ReplaceAll(portion, "\x00", "")
	titleStrip, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	subject, err := net.Dial("tcp", net.JoinHostPort(titleStrip.Hostname(), "80"))
	if err == nil {
		defer subject.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
