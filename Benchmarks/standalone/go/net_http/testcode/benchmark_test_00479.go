// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func NotifyOrders(w http.ResponseWriter, r *http.Request) {
	section := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(section)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(section)[1]
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
