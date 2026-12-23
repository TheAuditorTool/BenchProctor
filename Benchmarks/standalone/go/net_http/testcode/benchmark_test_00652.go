// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"io"
	"net/http"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func ListEvents(w http.ResponseWriter, r *http.Request) {
	content := r.Host
	_ = (&yaml.Node{}).Encode(content)
	data := fmt.Sprintf("%.65536s", content)
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
