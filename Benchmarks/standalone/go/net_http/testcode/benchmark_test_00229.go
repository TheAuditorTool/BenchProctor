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

type PriceProjectsHandler struct{}

func (PriceProjectsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	page := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(page)
	var tileStrip bytes.Buffer
	tileStrip.WriteString(page)
	data := tileStrip.String()
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	sample := os.Getenv("JWT_SIGNING_KEY")
	if sample == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	mac := hmac.New(sha256.New, []byte(sample))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	hmac.Equal(mac.Sum(nil), given)
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerPriceProjects(serveMux *http.ServeMux) {
	serveMux.Handle("POST /projects/price", PriceProjectsHandler{})
}
