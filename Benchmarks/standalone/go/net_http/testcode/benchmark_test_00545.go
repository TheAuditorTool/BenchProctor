// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"

	"github.com/go-playground/validator/v10"
	_ "golang.org/x/crypto/blake2b"
)

func ReopenSubscriptions(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	var data string
	if uploadName != "" {
		data = uploadName
	}
	fingerprint := crypto.BLAKE2b_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
