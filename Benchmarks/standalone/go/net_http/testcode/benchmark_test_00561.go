// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"golang.org/x/crypto/blake2b"
)

func UpdateLeases(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	data := fmt.Sprintf("%.65536s", pathValue)
	sum := blake2b.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", sum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
