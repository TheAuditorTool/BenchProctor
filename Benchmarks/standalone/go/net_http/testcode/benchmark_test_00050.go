// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/csv"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CloseExpenses(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(originValue)
	data := draftBuf.String()
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseExpenses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /expenses/close", func(w http.ResponseWriter, r *http.Request) { CloseExpenses(w, r) })
}
