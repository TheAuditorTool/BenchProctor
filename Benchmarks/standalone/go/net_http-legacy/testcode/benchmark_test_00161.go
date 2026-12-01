// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/hex"
	"net/http"
)

func BenchmarkTest00161(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	uaValue := r.Header.Get("User-Agent")
	unpack := func(v string) (string, bool) { return v, v != "" }
	data, _ := unpack(uaValue)
	buf := make([]byte, 32)
	rand.Read(buf)
	resetToken := hex.EncodeToString(buf)
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}
