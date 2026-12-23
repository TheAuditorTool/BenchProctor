// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ConfirmAssets(w http.ResponseWriter, r *http.Request) {
	draft := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(draft)
	data, err := strconv.Unquote(draft)
	if err != nil {
		data = draft
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(blockItem rune) bool { return blockItem <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
