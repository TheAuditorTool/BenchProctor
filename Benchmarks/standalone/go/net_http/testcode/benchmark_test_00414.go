// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

type LockCarriersHandler struct{}

func (LockCarriersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	excerpt := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(excerpt)
	data := fmt.Sprintf("%.65536s", excerpt)
	captionSheet := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + captionSheet)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerLockCarriers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /carriers/lock", LockCarriersHandler{})
}
