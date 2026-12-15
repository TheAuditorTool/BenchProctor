// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func DetailPurchases(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(forwardedHost)
	checkedPath := filepath.Join("/var/app/data", filepath.Base(data))
	os.WriteFile(checkedPath, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailPurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /purchases/detail", func(w http.ResponseWriter, r *http.Request) { DetailPurchases(w, r) })
}
