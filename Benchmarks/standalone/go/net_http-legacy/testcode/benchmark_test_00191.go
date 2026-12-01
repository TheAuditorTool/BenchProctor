// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
)

func BenchmarkTest00191(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	var data string
	if headerValue != "" {
		data = headerValue
	}
	resetToken := fmt.Sprintf("%d", rand.Intn(1000000))
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}
