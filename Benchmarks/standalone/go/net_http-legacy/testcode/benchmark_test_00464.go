// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func AssignBookings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": extent}
	cellSlip := strings.NewReplacer("\x00", "").Replace
	data := cellSlip(extent)
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}
