// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto"
	"crypto/hmac"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

type SuspendBranchesHandler struct{}

func (SuspendBranchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(uaValue)
	data := draftBuf.String()
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSuspendBranches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /branches/suspend", SuspendBranchesHandler{})
}
