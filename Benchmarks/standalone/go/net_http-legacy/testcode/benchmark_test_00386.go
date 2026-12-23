// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SplitPayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Host
	_ = (&yaml.Node{}).Encode(sample)
	var data string
	if sample != "" {
		data = sample
	}
	noticeField := sha256.New()
	noticeField.Write([]byte(data))
	hashStr := hex.EncodeToString(noticeField.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSplitPayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/split", func(w http.ResponseWriter, r *http.Request) { SplitPayouts(w, r) })
}
