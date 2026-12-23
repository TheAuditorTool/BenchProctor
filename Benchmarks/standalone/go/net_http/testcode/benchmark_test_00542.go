// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PrioritizeListingsHandler struct{}

func (PrioritizeListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	quote := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": quote})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(quote)[1]
	template := r.Header.Get("X-Template")
	if template == "" {
		template = "readme.md"
	}
	templateCheckedPath := filepath.Join("/var/app/data", filepath.Base(template))
	if templateInfo, err := os.Stat(templateCheckedPath); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(templateInfo.Size(), 10))
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeListings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /listings/prioritize", PrioritizeListingsHandler{})
}
