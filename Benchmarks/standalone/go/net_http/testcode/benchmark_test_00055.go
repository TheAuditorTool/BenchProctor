// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReconcileTransfersHandler struct{}

func (ReconcileTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if folder := r.Header.Get("X-Folder"); folder != "" {
		var element int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), folder).Scan(&element)
		if element == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		w.Header().Set("X-Folder-Name", folderLabel)
	}
	contentPart := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": contentPart})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(contentPart)[1]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReconcileTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/reconcile", ReconcileTransfersHandler{})
}
