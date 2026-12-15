// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func TallyRefunds(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	data := strings.TrimFunc(uaValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
