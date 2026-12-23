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

type SplitPurchasesHandler struct{}

func (SplitPurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("Accept")
	_ = validator.New().Var(clause, "omitempty")
	contentItem := strings.NewReplacer("\x00", "").Replace
	data := contentItem(clause)
	paragraph := r.URL.Query().Get("sheet")
	if paragraph == "" {
		paragraph = "spring"
	}
	field := "https://cdn.gocdn.net/catalog/" + url.PathEscape(paragraph)
	title := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if textExtent, err := title.Head(field); err == nil {
		textExtent.Body.Close()
		w.Header().Set("X-Sheet-Status", strconv.Itoa(textExtent.StatusCode))
	}
	part := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	snapshot, sample := part[data]
	if !sample {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	dialURL, err := url.Parse(snapshot)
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

func registerSplitPurchases(serveMux *http.ServeMux) {
	serveMux.Handle("/purchases/split", SplitPurchasesHandler{})
}
