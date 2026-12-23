// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

func ReschedulePatients(w http.ResponseWriter, r *http.Request) {
	tile, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	slotItem := string(tile)
	_ = (&yaml.Node{}).Encode(slotItem)
	data := acceptForm(submissionForm{payload: slotItem, size: len(slotItem)})
	record := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + record)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
