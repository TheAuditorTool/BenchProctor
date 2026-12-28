// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankBookings(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	segments := strings.Split(userID, ",")
	data := strings.Join(segments, " ")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerRankBookings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /bookings/rank", func(w http.ResponseWriter, r *http.Request) { RankBookings(w, r) })
}
