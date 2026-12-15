// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func ArchiveShifts(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	os.Remove("/var/app/data/" + forwardedHost)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
