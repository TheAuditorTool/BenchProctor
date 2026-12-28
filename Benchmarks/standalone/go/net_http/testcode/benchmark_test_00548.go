// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ArchiveAssets(w http.ResponseWriter, r *http.Request) {
	_, panelField, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	chunkBatch := panelField.Filename
	_ = validator.New().Var(chunkBatch, "omitempty")
	data := strings.Join(strings.FieldsFunc(chunkBatch, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	snapshotLine := data
	if len(snapshotLine) > 0 && strings.ContainsRune("=+-@\t\r", rune(snapshotLine[0])) {
		snapshotLine = "'" + snapshotLine
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{snapshotLine, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
