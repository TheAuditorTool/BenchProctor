// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

type ReviewSurveysHandler struct{}

func (ReviewSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(panel, "omitempty")
	data := acceptForm(submissionForm{payload: panel, size: len(panel)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	quotePage, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(quotePage, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerReviewSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("/surveys/review", ReviewSurveysHandler{})
}
