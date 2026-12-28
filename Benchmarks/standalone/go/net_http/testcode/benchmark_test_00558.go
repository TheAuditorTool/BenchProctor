// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/md4"
)

func FinalizeTrainings(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Values("X-Tag")
	var summarySlip string
	if len(extent) > 0 {
		summarySlip = extent[0]
	}
	_, _ = bson.Marshal(bson.M{"value": summarySlip})
	data, _ := strings.CutPrefix(summarySlip, "\ufeff")
	field := md4.New()
	field.Write([]byte(data))
	hashStr := hex.EncodeToString(field.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerFinalizeTrainings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trainings/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeTrainings(w, r) })
}
