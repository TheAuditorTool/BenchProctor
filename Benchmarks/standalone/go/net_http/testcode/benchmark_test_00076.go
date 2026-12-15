// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

type ScheduleReturnsHandler struct{}

func (ScheduleReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(xmlBody)
	checkedPath := filepath.Join("/var/app/data", filepath.Base(xmlBody))
	content, err := os.ReadFile(checkedPath)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerScheduleReturns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /returns/schedule", ScheduleReturnsHandler{})
}
