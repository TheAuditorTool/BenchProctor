// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

type PlanReservationsHandler struct{}

func (PlanReservationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cellEntry := string(draft)
	_ = (&yaml.Node{}).Encode(cellEntry)
	data := acceptForm(submissionForm{payload: cellEntry, size: len(cellEntry)})
	segment := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(segment)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerPlanReservations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reservations/plan", PlanReservationsHandler{})
}
