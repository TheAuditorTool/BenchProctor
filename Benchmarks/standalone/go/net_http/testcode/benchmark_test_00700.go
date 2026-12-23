// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func MergeMilestones(w http.ResponseWriter, r *http.Request) {
	title := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(title)
	var snapshotCard bytes.Buffer
	snapshotCard.WriteString(title)
	data := snapshotCard.String()
	part, _ := blake2b.New256(nil)
	part.Write([]byte(data))
	hashStr := hex.EncodeToString(part.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
