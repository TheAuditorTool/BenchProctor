// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ReopenShipments(w http.ResponseWriter, r *http.Request) {
	slot := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(slot)
	data := acceptForm(submissionForm{payload: slot, size: len(slot)})
	portionCard := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !portionCard.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
