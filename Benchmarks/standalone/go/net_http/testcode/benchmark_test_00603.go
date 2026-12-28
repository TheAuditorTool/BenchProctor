// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReopenItineraries(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	summary := strings.Split(cookieValue, ",")
	for i, snapshotEntry := range summary {
		summary[i] = strings.TrimSpace(snapshotEntry)
	}
	data := strings.Join(summary, ",")
	postingRow := "/var/app/data"
	noticeSlip := filepath.Clean(filepath.Join(postingRow, data))
	if noticeSlip != postingRow && !strings.HasPrefix(noticeSlip, postingRow+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	reportFile, err := os.Open(noticeSlip)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerReopenItineraries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /itineraries/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenItineraries(w, r) })
}
