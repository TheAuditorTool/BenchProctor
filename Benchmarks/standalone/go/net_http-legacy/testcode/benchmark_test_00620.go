// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"hash/crc32"
	"net/http"

	"gopkg.in/yaml.v3"
)

func PublishVehicles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(sample)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(sample)
	data := draftBuf.String()
	textBlock := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", textBlock)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
