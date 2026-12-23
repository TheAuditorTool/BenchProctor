// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

type MergeJobsHandler struct{}

func (MergeJobsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(memo)
	data := fmt.Sprintf("%.65536s", memo)
	cellStack := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", cellStack)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerMergeJobs(serveMux *http.ServeMux) {
	serveMux.Handle("/jobs/merge", MergeJobsHandler{})
}
