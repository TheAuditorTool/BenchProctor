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

func ReassignTimesheets(w http.ResponseWriter, r *http.Request) {
	tile := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(tile)
	data := strings.TrimFunc(tile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	pieceLot := make([]byte, 16)
	rand.Read(pieceLot)
	slot := hmac.New(sha256.New, keyHash[:])
	slot.Write(pieceLot)
	piece, err := rc4.NewCipher(slot.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	piece.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(pieceLot, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
