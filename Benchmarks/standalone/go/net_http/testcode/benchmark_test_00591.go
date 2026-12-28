// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type CloseCategoriesHandler struct{}

func (CloseCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	snapshot := strings.Split(cookieValue, ",")
	for i, chunkLeaf := range snapshot {
		snapshot[i] = strings.TrimSpace(chunkLeaf)
	}
	data := strings.Join(snapshot, ",")
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerCloseCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/close", CloseCategoriesHandler{})
}
