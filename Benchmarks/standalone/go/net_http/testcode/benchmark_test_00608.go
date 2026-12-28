// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

type DuplicateVehiclesHandler struct{}

func (DuplicateVehiclesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sample := r.URL.Query().Get("id")
	elementStrip := strings.Split(sample, ",")
	data := strings.Join(elementStrip, " ")
	clause := "/var/app/data"
	excerpt := filepath.Clean(filepath.Join(clause, data))
	if excerpt != clause && !strings.HasPrefix(excerpt, clause+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	os.Remove(excerpt)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateVehicles(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vehicles/duplicate", DuplicateVehiclesHandler{})
}
