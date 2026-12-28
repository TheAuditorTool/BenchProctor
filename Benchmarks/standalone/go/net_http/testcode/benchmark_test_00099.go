// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func RankProducts(w http.ResponseWriter, r *http.Request) {
	title := r.Host
	_ = (&yaml.Node{}).Encode(title)
	layStrip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layStrip, title)
	bodyDigest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRankProducts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /products/rank", func(w http.ResponseWriter, r *http.Request) { RankProducts(w, r) })
}
