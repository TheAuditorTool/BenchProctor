// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ApproveDispatches(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	bodyDigest := sha256.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(multipartValue)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerApproveDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /dispatches/approve", func(w http.ResponseWriter, r *http.Request) { ApproveDispatches(w, r) })
}
