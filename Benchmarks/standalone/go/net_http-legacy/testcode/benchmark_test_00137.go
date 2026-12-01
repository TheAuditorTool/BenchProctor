// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/hex"
	"net/http"
	"strings"
)

func BenchmarkTest00137(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	var data string
	for _, token := range strings.Split(multipartValue, ",") {
		data = token
	}
	buf := make([]byte, 32)
	rand.Read(buf)
	resetToken := hex.EncodeToString(buf)
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}
