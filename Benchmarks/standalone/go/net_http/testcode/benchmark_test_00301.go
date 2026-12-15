// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

type SettleTrainingsHandler struct{}

func (SettleTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	contentMac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	contentMac.Write([]byte(data))
	hashStr := hex.EncodeToString(contentMac.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSettleTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trainings/settle", SettleTrainingsHandler{})
}
