// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha3"
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ReserveProducts(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(acceptValue)
	data := draftBuf.String()
	sum := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", sum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
