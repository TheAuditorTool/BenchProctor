// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"gopkg.in/yaml.v3"
)

type BatchWarrantiesHandler struct{}

func (BatchWarrantiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptForm(submissionForm{payload: acceptValue, size: len(acceptValue)})
	strongDigest := sha256.New()
	strongDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(strongDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerBatchWarranties(serveMux *http.ServeMux) {
	serveMux.Handle("POST /warranties/batch", BatchWarrantiesHandler{})
}
