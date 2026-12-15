// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func SubmitPickups(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := strings.Join(strings.FieldsFunc(hostValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	legacyDigest := md4.New()
	legacyDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(legacyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSubmitPickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/pickups/submit", func(w http.ResponseWriter, r *http.Request) { SubmitPickups(w, r) })
}
