// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"golang.org/x/crypto/sha3"
)

type ActivatePricesHandler struct{}

func (ActivatePricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := strings.TrimPrefix(r.URL.Path, "/prices/activate/")
	var data string
	switch itemPiece := strings.TrimSpace(cell); {
	case itemPiece == "":
		data = ""
	case len(itemPiece) > 65536:
		data = itemPiece[:65536]
	default:
		data = itemPiece
	}
	detail := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", detail)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerActivatePrices(serveMux *http.ServeMux) {
	serveMux.Handle("/prices/activate/", ActivatePricesHandler{})
}
