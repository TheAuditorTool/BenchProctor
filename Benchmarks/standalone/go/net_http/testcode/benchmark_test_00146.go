// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type TrackCouponsHandler struct{}

func (TrackCouponsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(uploadName)[1]
	bodyDigest := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTrackCoupons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /coupons/track", TrackCouponsHandler{})
}
