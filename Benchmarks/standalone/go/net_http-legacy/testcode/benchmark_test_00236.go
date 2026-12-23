// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func CancelAccounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(memo)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(memo)
	data := draftBuf.String()
	entryLot := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	entryLot.Write([]byte(data))
	hashStr := hex.EncodeToString(entryLot.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
