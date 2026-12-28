// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"io"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func SummarizeParcels(w http.ResponseWriter, r *http.Request) {
	title := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(title)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(title)[1]
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
