// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ShowChannelsHandler struct{}

func (ShowChannelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	part := r.Header.Get("Accept")
	_ = validator.New().Var(part, "omitempty")
	listingCard := strings.NewReplacer("\x00", "").Replace
	data := listingCard(part)
	paragraph := r.URL.Query().Get("sheet")
	if paragraph == "" {
		paragraph = "spring"
	}
	clause := "https://cdn.gocdn.net/catalog/" + url.PathEscape(paragraph)
	field := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if excerptRecord, err := field.Head(clause); err == nil {
		excerptRecord.Body.Close()
		w.Header().Set("X-Sheet-Status", strconv.Itoa(excerptRecord.StatusCode))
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

func registerShowChannels(serveMux *http.ServeMux) {
	serveMux.Handle("/channels/show", ShowChannelsHandler{})
}
