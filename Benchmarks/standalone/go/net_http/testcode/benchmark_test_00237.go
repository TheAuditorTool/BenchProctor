// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"net/url"
	"os"
)

func PublishTeams(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	data, _ := url.QueryUnescape(pathValue)
	digest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
