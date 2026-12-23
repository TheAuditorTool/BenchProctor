// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

type RestoreClinicsHandler struct{}

func (RestoreClinicsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Host
	_ = (&yaml.Node{}).Encode(posting)
	var data string
	if posting != "" {
		data = posting
	}
	summaryItem := md4.New()
	summaryItem.Write([]byte(data))
	hashStr := hex.EncodeToString(summaryItem.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRestoreClinics(serveMux *http.ServeMux) {
	serveMux.Handle("/clinics/restore", RestoreClinicsHandler{})
}
