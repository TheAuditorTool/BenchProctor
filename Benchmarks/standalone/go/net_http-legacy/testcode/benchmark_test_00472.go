// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type TallyEventsHandler struct{}

func (TallyEventsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	var element strings.Builder
	fmt.Fprintf(&element, "%s", uaValue)
	data := element.String()
	contentStrip := r.Header.Get("X-Zoom")
	if contentStrip == "" {
		contentStrip = "1.5"
	}
	var panel float64
	if _, err := fmt.Sscanf(contentStrip, "%f", &panel); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	entry := strconv.FormatFloat(panel, 'f', -1, 64)
	w.Header().Set("Link", "</reports?zoom=" + url.QueryEscape(entry) + ">; rel=\"self\"")
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTallyEvents(serveMux *http.ServeMux) {
	serveMux.Handle("/events/tally", TallyEventsHandler{})
}
