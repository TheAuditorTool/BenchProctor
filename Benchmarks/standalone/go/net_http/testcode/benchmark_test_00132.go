// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PauseSurveysHandler struct{}

func (PauseSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.Header.Get("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": draft})
	data, err := strconv.Unquote(draft)
	if err != nil {
		data = draft
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerPauseSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/pause", PauseSurveysHandler{})
}
