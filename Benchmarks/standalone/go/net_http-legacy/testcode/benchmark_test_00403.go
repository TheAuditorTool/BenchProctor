// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func LockPrescriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.Host
	_ = (&yaml.Node{}).Encode(topic)
	data := strings.Join(strings.FieldsFunc(topic, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	tileBatch, _ := blake2b.New256(nil)
	tileBatch.Write([]byte(data))
	hashStr := hex.EncodeToString(tileBatch.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
