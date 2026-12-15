// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net"
	"net/http"
	"net/url"
	"strconv"

	"gopkg.in/yaml.v3"
)

type UpdateTicketsHandler struct{}

func (UpdateTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data, unquoteErr := strconv.Unquote(rawBody)
	if unquoteErr != nil {
		data = rawBody
	}
	dialURL, dialErr := url.Parse(data)
	if dialErr != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	conn, err := net.Dial("tcp", net.JoinHostPort(dialURL.Hostname(), "80"))
	if err == nil {
		defer conn.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/update", UpdateTicketsHandler{})
}
