// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func SettleAppointments(w http.ResponseWriter, r *http.Request) {
	panel := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(panel)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", panel)
	data := relayBuilder.String()
	phrasePart := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !phrasePart.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
