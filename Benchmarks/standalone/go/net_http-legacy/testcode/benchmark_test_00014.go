// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/golang-jwt/jwt/v5"
)

type RestoreDepartmentsHandler struct{}

func (RestoreDepartmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Values("X-Tag")
	var chunkRow string
	if len(sheet) > 0 {
		chunkRow = sheet[0]
	}
	_ = jwt.MapClaims{"value": chunkRow}
	data := chunkRow
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerRestoreDepartments(serveMux *http.ServeMux) {
	serveMux.Handle("/departments/restore", RestoreDepartmentsHandler{})
}
