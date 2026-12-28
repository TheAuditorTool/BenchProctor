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

func ScheduleDiscounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	slot := r.Header.Values("X-Tag")
	var textStrip string
	if len(slot) > 0 {
		textStrip = slot[0]
	}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(textStrip)[1]
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	stripEntry := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if stripEntry[0] == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	itemCard := false
	for _, subjectLot := range stripEntry {
		if subjectLot == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(subjectLot))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			itemCard = true
		}
	}
	if !itemCard {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
