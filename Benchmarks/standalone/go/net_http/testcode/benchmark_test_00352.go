// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"golang.org/x/crypto/blake2b"
)

func EstimateRefunds(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Get("X-Forwarded-Host")
	data, _ := strings.CutPrefix(extent, "\ufeff")
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
