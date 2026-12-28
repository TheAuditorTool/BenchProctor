// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
	"strings"
)

type RankPricesHandler struct{}

func (RankPricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Forwarded-Host")
	data, _ := strings.CutPrefix(section, "\ufeff")
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRankPrices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prices/rank", RankPricesHandler{})
}
