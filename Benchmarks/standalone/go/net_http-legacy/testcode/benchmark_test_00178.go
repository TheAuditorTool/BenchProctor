// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"
)

func ExtendUnits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := strings.TrimPrefix(r.URL.Path, "/units/extend/")
	var quoteGroup strings.Builder
	fmt.Fprintf(&quoteGroup, "%s", cell)
	data := quoteGroup.String()
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerExtendUnits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/units/extend/", func(w http.ResponseWriter, r *http.Request) { ExtendUnits(w, r) })
}
