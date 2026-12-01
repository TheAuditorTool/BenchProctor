// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
)

func BenchmarkTest00281(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := string(bytes.TrimSpace([]byte(xmlBody)))
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
