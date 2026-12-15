// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/csv"
	"io"
	"net/http"
	"os"
)

func NotifyDeposits(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), xmlBody)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
