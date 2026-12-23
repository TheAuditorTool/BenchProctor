// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func PlanPayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Host
	var snapshotSlip strings.Builder
	fmt.Fprintf(&snapshotSlip, "%s", summary)
	data := snapshotSlip.String()
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		recipientCount++
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}

func registerPlanPayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/plan", func(w http.ResponseWriter, r *http.Request) { PlanPayouts(w, r) })
}
