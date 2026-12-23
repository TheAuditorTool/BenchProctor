// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type NotifyTicketsHandler struct{}

func (NotifyTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	sheet := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	captionField, section := sheet[data]
	if !section {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(captionField, http.StatusFound).ServeHTTP(w, r)
}

func registerNotifyTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/notify", NotifyTicketsHandler{})
}
