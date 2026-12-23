// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/sha3"
)

func ArchiveSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	var data string
	switch memo := strings.TrimSpace(uploadName); {
	case memo == "":
		data = ""
	case len(memo) > 65536:
		data = memo[:65536]
	default:
		data = memo
	}
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
