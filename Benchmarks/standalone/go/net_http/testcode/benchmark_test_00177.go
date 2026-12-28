// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"

	"gopkg.in/yaml.v3"
)

func LockCustomers(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(content)
	data := acceptForm(submissionForm{payload: content, size: len(content)})
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
