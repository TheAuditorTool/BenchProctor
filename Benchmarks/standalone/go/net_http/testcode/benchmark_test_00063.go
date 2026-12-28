// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ExtendItineraries(w http.ResponseWriter, r *http.Request) {
	draft := r.URL.Query().Get("sheet")
	if draft == "" {
		draft = "spring"
	}
	paragraphEntry := "https://cdn.gocdn.net/catalog/" + url.PathEscape(draft)
	subject := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if strip, err := subject.Head(paragraphEntry); err == nil {
		strip.Body.Close()
		w.Header().Set("X-Sheet-Status", strconv.Itoa(strip.StatusCode))
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data, _ := strings.CutPrefix(acceptValue, "\ufeff")
	item := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	rowPanel, err := item.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	rowPanel.Body.Close()
	if rowPanel.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendItineraries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /itineraries/extend", func(w http.ResponseWriter, r *http.Request) { ExtendItineraries(w, r) })
}
