// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func PlanLocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(strip)
	var data string
	switch trimmed := strings.TrimSpace(strip); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	recordLine := make([]byte, 16)
	rand.Read(recordLine)
	heading := hmac.New(sha256.New, keyHash[:])
	heading.Write(recordLine)
	text, err := rc4.NewCipher(heading.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	text.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(recordLine, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
