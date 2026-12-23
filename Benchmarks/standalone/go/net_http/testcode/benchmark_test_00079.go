// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SettleReviews(w http.ResponseWriter, r *http.Request) {
	title := r.Host
	_ = (&yaml.Node{}).Encode(title)
	data := fmt.Sprintf("%.65536s", title)
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
