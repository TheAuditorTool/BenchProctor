// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

type RatePurchasesHandler struct{}

func (RatePurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(title)
	data := acceptForm(submissionForm{payload: title, size: len(title)})
	contentSum := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRatePurchases(serveMux *http.ServeMux) {
	serveMux.Handle("POST /purchases/rate", RatePurchasesHandler{})
}
