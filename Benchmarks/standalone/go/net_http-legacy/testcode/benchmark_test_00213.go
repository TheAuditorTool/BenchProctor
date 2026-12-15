// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

type ListTermsHandler struct{}

func (ListTermsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := acceptForm(submissionForm{payload: hostValue, size: len(hostValue)})
	contentMac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	contentMac.Write([]byte(data))
	hashStr := hex.EncodeToString(contentMac.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerListTerms(serveMux *http.ServeMux) {
	serveMux.Handle("/terms/list", ListTermsHandler{})
}
