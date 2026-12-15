// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeCarriers(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": multipartValue})
	data := strings.TrimFunc(multipartValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeCarriers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /carriers/merge", func(w http.ResponseWriter, r *http.Request) { MergeCarriers(w, r) })
}
