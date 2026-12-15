// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type BatchSurveysHandler struct{}

func (BatchSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := strings.ReplaceAll(originValue, "\x00", "")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerBatchSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/batch", BatchSurveysHandler{})
}
