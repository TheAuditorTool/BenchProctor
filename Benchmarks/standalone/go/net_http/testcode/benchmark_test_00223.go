// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ApproveJobs(w http.ResponseWriter, r *http.Request) {
	quote := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": quote})
	data := fmt.Sprintf("%.65536s", quote)
	chunkLeaf := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + chunkLeaf)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
