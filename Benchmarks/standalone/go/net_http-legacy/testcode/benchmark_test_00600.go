// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func DuplicateRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var posting struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&posting); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	memoTile := posting.Payload
	_ = validator.New().Var(memoTile, "omitempty")
	data, _ := strings.CutPrefix(memoTile, "\ufeff")
	sample := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", sample)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
