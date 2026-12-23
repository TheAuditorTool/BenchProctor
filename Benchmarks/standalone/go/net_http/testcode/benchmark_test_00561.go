// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

type TrackBidsHandler struct{}

func (TrackBidsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	quote, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segmentBlock := string(quote)
	_ = (&yaml.Node{}).Encode(segmentBlock)
	var chunk []string
	for _, draft := range strings.Split(segmentBlock, ",") {
		if draft != "" {
			chunk = append(chunk, draft)
		}
	}
	data := strings.Join(chunk, ",")
	detail := filepath.Join("/var/app/data", filepath.Base(data))
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, detail); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackBids(serveMux *http.ServeMux) {
	serveMux.Handle("POST /bids/track", TrackBidsHandler{})
}
