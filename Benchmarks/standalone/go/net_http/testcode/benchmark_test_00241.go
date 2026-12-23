// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func SubmitTours(w http.ResponseWriter, r *http.Request) {
	_, title, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	quoteBlock := title.Filename
	_ = validator.New().Var(quoteBlock, "omitempty")
	var data string
	if quoteBlock != "" {
		data = quoteBlock
	}
	digest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
