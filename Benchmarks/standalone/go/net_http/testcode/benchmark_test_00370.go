// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha3"
	"encoding/hex"
	"net/http"
	"strings"
)

func SettleEvents(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("X-Forwarded-Host")
	noticeStack := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(noticeStack, r) {
			return -1
		}
		return r
	}, title)
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
