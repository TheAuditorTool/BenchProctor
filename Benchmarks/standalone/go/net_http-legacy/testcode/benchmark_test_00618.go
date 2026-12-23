// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func PinSuppliers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	element := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(element)
	data := strings.ReplaceAll(element, "\x00", "")
	detailPanel := "/var/app/data"
	cell := filepath.Clean(filepath.Join(detailPanel, data))
	strip, err := filepath.EvalSymlinks(cell)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if strip != detailPanel && !strings.HasPrefix(strip, detailPanel+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	os.Remove(strip)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPinSuppliers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/suppliers/pin", func(w http.ResponseWriter, r *http.Request) { PinSuppliers(w, r) })
}
