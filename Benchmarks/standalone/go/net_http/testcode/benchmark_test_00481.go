// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SubmitVenues(w http.ResponseWriter, r *http.Request) {
	part := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(part)
	captionPart := strings.NewReplacer("\x00", "").Replace
	data := captionPart(part)
	contentSum := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSubmitVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /venues/submit", func(w http.ResponseWriter, r *http.Request) { SubmitVenues(w, r) })
}
