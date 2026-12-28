// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"
)

type ReopenCategoriesHandler struct{}

func (ReopenCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("X-Forwarded-Host")
	topicUnit := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(topicUnit, r) {
			return -1
		}
		return r
	}, notice)
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReopenCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/reopen", ReopenCategoriesHandler{})
}
