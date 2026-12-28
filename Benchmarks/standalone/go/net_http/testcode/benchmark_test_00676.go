// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func AssignWarranties(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(title)
	var subjectRow []string
	for _, block := range strings.Split(title, ",") {
		if block != "" {
			subjectRow = append(subjectRow, block)
		}
	}
	data := strings.Join(subjectRow, ",")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
