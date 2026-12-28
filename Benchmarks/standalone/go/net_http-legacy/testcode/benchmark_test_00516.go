// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"

	"gopkg.in/yaml.v3"
)

func UnlockBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.Host
	_ = (&yaml.Node{}).Encode(fragment)
	var data string
	if fragment != "" {
		data = fragment
	}
	fingerprint := crypto.SHA256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerUnlockBudgets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/budgets/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockBudgets(w, r) })
}
