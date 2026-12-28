// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackSeasons(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	element := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !element.MatchString(userID) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	htmlOut := "<div>" + userID + "</div>"
	w.Write([]byte(htmlOut))
}

func registerTrackSeasons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /seasons/track", func(w http.ResponseWriter, r *http.Request) { TrackSeasons(w, r) })
}
