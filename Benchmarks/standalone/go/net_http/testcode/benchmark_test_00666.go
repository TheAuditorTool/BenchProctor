// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
)

func FinalizeRefunds(w http.ResponseWriter, r *http.Request) {
	if folder := r.Header.Get("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		w.Header().Set("X-Folder-Name", folderLabel)
	}
	detail := r.URL.Query().Get("id")
	var data string
	if detail != "" {
		data = detail
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerFinalizeRefunds(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /refunds/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeRefunds(w, r) })
}
