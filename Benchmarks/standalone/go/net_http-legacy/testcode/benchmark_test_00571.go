// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

type SplitCarriersHandler struct{}

func (SplitCarriersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(heading)
	data := acceptForm(submissionForm{payload: heading, size: len(heading)})
	titleBatch := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", titleBatch)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSplitCarriers(serveMux *http.ServeMux) {
	serveMux.Handle("/carriers/split", SplitCarriersHandler{})
}
