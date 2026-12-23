// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func NotifyVisits(w http.ResponseWriter, r *http.Request) {
	panel := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(panel)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", panel)
	data := relayBuilder.String()
	var snapshotRow float64
	if _, err := fmt.Sscanf(data, "%f", &snapshotRow); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatFloat(snapshotRow, 'f', -1, 64)
	log.Printf("User action: %s", portion)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
