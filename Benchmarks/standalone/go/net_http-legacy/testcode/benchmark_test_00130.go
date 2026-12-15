// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
)

type ConfirmTenantsHandler struct{}

func (ConfirmTenantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), authHeader)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmTenants(serveMux *http.ServeMux) {
	serveMux.Handle("/tenants/confirm", ConfirmTenantsHandler{})
}
