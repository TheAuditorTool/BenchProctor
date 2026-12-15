// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ScheduleAgreements(w http.ResponseWriter, r *http.Request) {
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
	var draftBuf bytes.Buffer
	draftBuf.WriteString(uploadName)
	data := draftBuf.String()
	hash := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", hash)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
