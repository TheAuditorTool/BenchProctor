// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type NotifyProjectsHandler struct{}

func (NotifyProjectsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/projects/notify/")
	_ = jwt.MapClaims{"value": pathValue}
	var data string
	switch trimmed := strings.TrimSpace(pathValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	overflow, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if overflow != 0 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerNotifyProjects(serveMux *http.ServeMux) {
	serveMux.Handle("/projects/notify/", NotifyProjectsHandler{})
}
