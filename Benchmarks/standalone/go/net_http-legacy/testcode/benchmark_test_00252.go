// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/md4"
)

func TallySuppliers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, heading, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	captionBlock := heading.Filename
	_ = validator.New().Var(captionBlock, "omitempty")
	fragment := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragment, r) {
			return -1
		}
		return r
	}, captionBlock)
	listing := md4.New()
	listing.Write([]byte(data))
	hashStr := hex.EncodeToString(listing.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTallySuppliers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/suppliers/tally", func(w http.ResponseWriter, r *http.Request) { TallySuppliers(w, r) })
}
