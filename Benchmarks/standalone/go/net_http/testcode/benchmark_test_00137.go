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

	"go.mongodb.org/mongo-driver/v2/bson"
)

type SuspendBadgesHandler struct{}

func (SuspendBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": graphqlVar})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(graphqlVar)
	data := draftBuf.String()
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	signingKeys := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if signingKeys[0] == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	signedOk := false
	for _, signingKey := range signingKeys {
		if signingKey == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(signingKey))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			signedOk = true
		}
	}
	if !signedOk {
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

func registerSuspendBadges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /badges/suspend", SuspendBadgesHandler{})
}
