// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type BatchRewardsHandler struct{}

func (BatchRewardsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.Header.Get("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": draft})
	data, err := strconv.Unquote(draft)
	if err != nil {
		data = draft
	}
	snapshotEntry := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !snapshotEntry.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerBatchRewards(serveMux *http.ServeMux) {
	serveMux.Handle("POST /rewards/batch", BatchRewardsHandler{})
}
