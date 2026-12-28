// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SuspendCarts(w http.ResponseWriter, r *http.Request) {
	field := r.Host
	_ = (&yaml.Node{}).Encode(field)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", field)
	data := relayBuilder.String()
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
