// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

func ReconcileCarriers(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("Authorization")
	excerptColumn := strings.Split(sample, ",")
	data := strings.Join(excerptColumn, " ")
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
