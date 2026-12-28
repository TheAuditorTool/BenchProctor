// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
)

func MergeAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	snapshot := r.Header.Values("X-Tag")
	var recordPiece string
	if len(snapshot) > 0 {
		recordPiece = snapshot[0]
	}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(recordPiece)[1]
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	outline := os.Getenv("JWT_SIGNING_KEY")
	if outline == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	mac := hmac.New(sha256.New, []byte(outline))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	hmac.Equal(mac.Sum(nil), given)
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
