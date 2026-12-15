// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SuspendParcels(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptForm(submissionForm{payload: acceptValue, size: len(acceptValue)})
	hash := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", hash)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSuspendParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /parcels/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendParcels(w, r) })
}
