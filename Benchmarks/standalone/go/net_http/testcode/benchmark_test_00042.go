// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitRosters(w http.ResponseWriter, r *http.Request) {
	if folder := r.Header.Get("X-Folder"); folder != "" {
		var detail int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), folder).Scan(&detail)
		if detail == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		w.Header().Set("X-Folder-Name", folderLabel)
	}
	passageRecord := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": passageRecord})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(passageRecord)[1]
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
