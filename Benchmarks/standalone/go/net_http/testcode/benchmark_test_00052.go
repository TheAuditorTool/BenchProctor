// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/hex"
	"net/http"
)

func BenchmarkTest00052(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	form := submissionForm{payload: cookieValue}
	data := form.payload
	buf := make([]byte, 32)
	rand.Read(buf)
	resetToken := hex.EncodeToString(buf)
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}
