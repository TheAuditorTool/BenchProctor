// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"gopkg.in/yaml.v3"
)

func PrioritizeProposals(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	data, unquoteErr := strconv.Unquote(forwardedHost)
	if unquoteErr != nil {
		data = forwardedHost
	}
	checkedPath := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(checkedPath)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
