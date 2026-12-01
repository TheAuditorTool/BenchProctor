// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
)

func BenchmarkTest00119(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	segments := strings.Split(authHeader, ",")
	data := strings.Join(segments, " ")
	resetToken := fmt.Sprintf("%d", rand.Intn(1000000))
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}
