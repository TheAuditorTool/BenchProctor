// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strconv"
)

type SchedulePartnersHandler struct{}

func (SchedulePartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.Header.Get("X-Forwarded-Host")
	var headingPart bytes.Buffer
	headingPart.WriteString(entry)
	data := headingPart.String()
	var caption float64
	if _, err := fmt.Sscanf(data, "%f", &caption); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	element := strconv.FormatFloat(caption, 'f', -1, 64)
	trustedSettings.Store("partner_callback_host", element)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSchedulePartners(serveMux *http.ServeMux) {
	serveMux.Handle("/partners/schedule", SchedulePartnersHandler{})
}
