// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

type PinQuotesHandler struct{}

func (PinQuotesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var panel struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&panel); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fragmentStrip := panel.Item.Value
	_ = jwt.MapClaims{"value": fragmentStrip}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(fragmentStrip)
	data := draftBuf.String()
	portion := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	portion.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", portion.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPinQuotes(serveMux *http.ServeMux) {
	serveMux.Handle("/quotes/pin", PinQuotesHandler{})
}
