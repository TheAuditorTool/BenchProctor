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

type RestorePledgesHandler struct{}

func (RestorePledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(forwardedIP)
	data := forwardedIP
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRestorePledges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pledges/restore", RestorePledgesHandler{})
}
