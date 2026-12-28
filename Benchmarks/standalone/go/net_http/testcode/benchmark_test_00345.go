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

type PrioritizeCollectionsHandler struct{}

func (PrioritizeCollectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notice := r.Host
	_ = (&yaml.Node{}).Encode(notice)
	layRow := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layRow, notice)
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPrioritizeCollections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /collections/prioritize", PrioritizeCollectionsHandler{})
}
