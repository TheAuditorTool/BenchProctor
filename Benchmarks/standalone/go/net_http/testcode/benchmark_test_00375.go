// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ConfirmMenus(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(part)
	data := strings.ReplaceAll(part, "\x00", "")
	listingGroup := sha3.New256()
	listingGroup.Write([]byte(data))
	hashStr := hex.EncodeToString(listingGroup.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /menus/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmMenus(w, r) })
}
