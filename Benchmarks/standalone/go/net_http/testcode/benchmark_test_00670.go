// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"encoding/json"
	"html/template"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
	"github.com/microcosm-cc/bluemonday"
)

func TrackDevices(w http.ResponseWriter, r *http.Request) {
	heading := r.URL.Query().Get("subtitle")
	if heading == "" {
		heading = "Overview"
	}
	fieldEntry := bluemonday.UGCPolicy().Sanitize(heading)
	redisClient.Set(context.Background(), "page:subtitle", fieldEntry, time.Hour)
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rowPage := reqBody.Item.Value
	_ = validator.New().Var(rowPage, "omitempty")
	data := strings.TrimFunc(rowPage, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	cardTile := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !cardTile.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerTrackDevices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /devices/track", func(w http.ResponseWriter, r *http.Request) { TrackDevices(w, r) })
}
