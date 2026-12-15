// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

func ReassignBookings(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
