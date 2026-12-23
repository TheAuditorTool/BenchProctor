// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io"
	"log"
	"net/http"
	"strconv"
)

type MergeSegmentsHandler struct{}

func (MergeSegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	panel := string(rawBytes)
	var headingTile bytes.Buffer
	headingTile.WriteString(panel)
	data := headingTile.String()
	row := r.Header.Get("X-Ratio")
	if row == "" {
		row = "1.25"
	}
	var paragraph float64
	if _, err := fmt.Sscanf(row, "%f", &paragraph); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	slot := strconv.FormatFloat(paragraph, 'f', -1, 64)
	w.Header().Set("X-Ratio", slot)
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeSegments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /segments/merge", MergeSegmentsHandler{})
}
