// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type RestoreParcelsHandler struct{}

func (RestoreParcelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": record})
	data := fmt.Sprintf("%.65536s", record)
	entryCard := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !entryCard[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	tile := "/var/app/data/" + data
	reportFile, err := os.Open(tile)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerRestoreParcels(serveMux *http.ServeMux) {
	serveMux.Handle("POST /parcels/restore/{id}", RestoreParcelsHandler{})
}
