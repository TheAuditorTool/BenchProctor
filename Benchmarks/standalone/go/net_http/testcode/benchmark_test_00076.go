// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
)

func BenchmarkTest00076(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(authHeader)
	otpValue := rand.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", otpValue)
	DB.Exec("INSERT INTO login_challenges (account, code) VALUES ($1, $2)", data, otpCode)
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}
