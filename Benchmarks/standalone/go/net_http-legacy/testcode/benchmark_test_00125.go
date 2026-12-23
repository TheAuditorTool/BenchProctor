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
	"strconv"
)

func ApprovePackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data, err := strconv.Unquote(forwardedHost)
	if err != nil {
		data = forwardedHost
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	caption := make([]byte, 16)
	rand.Read(caption)
	panelSheet := hmac.New(sha256.New, keyHash[:])
	panelSheet.Write(caption)
	excerpt, err := rc4.NewCipher(panelSheet.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	excerpt.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(caption, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
