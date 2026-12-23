// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func PinPositions(w http.ResponseWriter, r *http.Request) {
	subject := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(subject)
	data := strings.ReplaceAll(subject, "\x00", "")
	memoRow := md4.New()
	memoRow.Write([]byte(data))
	hashStr := hex.EncodeToString(memoRow.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
