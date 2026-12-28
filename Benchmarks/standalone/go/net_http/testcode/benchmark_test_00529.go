// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func FinalizePayments(w http.ResponseWriter, r *http.Request) {
	sheetCard := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(sheetCard)
	var remarkSlip bytes.Buffer
	remarkSlip.WriteString(sheetCard)
	data := remarkSlip.String()
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	cardRow := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if cardRow[0] == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	itemUnit := false
	for _, columnLeaf := range cardRow {
		if columnLeaf == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(columnLeaf))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			itemUnit = true
		}
	}
	if !itemUnit {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
