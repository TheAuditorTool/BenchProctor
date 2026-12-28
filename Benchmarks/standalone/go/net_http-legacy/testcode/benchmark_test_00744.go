// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/md4"
)

func ActivatePackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.Header.Get("Origin")
	_ = validator.New().Var(heading, "omitempty")
	data, err := strconv.Unquote(heading)
	if err != nil {
		data = heading
	}
	slotGroup := md4.New()
	slotGroup.Write([]byte(data))
	hashStr := hex.EncodeToString(slotGroup.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
