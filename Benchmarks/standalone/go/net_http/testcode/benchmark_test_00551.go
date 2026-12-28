// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func PublishFleets(w http.ResponseWriter, r *http.Request) {
	strip := r.FormValue("field")
	var postingLot []string
	for _, cardRow := range strings.Split(strip, ",") {
		if cardRow != "" {
			postingLot = append(postingLot, cardRow)
		}
	}
	data := strings.Join(postingLot, ",")
	quoteBlock := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(quoteBlock, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
