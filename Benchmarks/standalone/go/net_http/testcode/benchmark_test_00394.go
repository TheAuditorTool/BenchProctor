// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"
)

func ReassignForecasts(w http.ResponseWriter, r *http.Request) {
	var summary struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&summary)
	subjectRow := summary.Variables["input"]
	data := subjectRow
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	fingerprint := crypto.SHA256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
