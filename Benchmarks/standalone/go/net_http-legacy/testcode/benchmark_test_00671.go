// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ExtendPayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(sheet)
	data := strings.ReplaceAll(sheet, "\x00", "")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerExtendPayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/extend", func(w http.ResponseWriter, r *http.Request) { ExtendPayouts(w, r) })
}
