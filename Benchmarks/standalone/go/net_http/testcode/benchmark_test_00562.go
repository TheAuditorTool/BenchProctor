// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

func FinalizeProposals(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	processed := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(pathValue, "****")
	fmt.Fprintln(os.Stderr, "user action: "+processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
