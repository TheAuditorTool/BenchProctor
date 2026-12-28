// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RestoreMemberships(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, listing, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sheetPiece := listing.Filename
	_ = validator.New().Var(sheetPiece, "omitempty")
	data, err := strconv.Unquote(sheetPiece)
	if err != nil {
		data = sheetPiece
	}
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRestoreMemberships(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/memberships/restore", func(w http.ResponseWriter, r *http.Request) { RestoreMemberships(w, r) })
}
