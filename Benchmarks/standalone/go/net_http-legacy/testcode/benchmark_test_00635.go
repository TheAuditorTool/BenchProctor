// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"

	"github.com/golang-jwt/jwt/v5"
)

type FinalizePartnersHandler struct{}

func (FinalizePartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.FormValue("multipart_field")
	_ = jwt.MapClaims{"value": heading}
	data := fmt.Sprintf("%.65536s", heading)
	clauseColumn := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + clauseColumn)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerFinalizePartners(serveMux *http.ServeMux) {
	serveMux.Handle("/partners/finalize", FinalizePartnersHandler{})
}
