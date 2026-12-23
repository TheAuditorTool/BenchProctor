// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"fmt"
	"net/http"

	"github.com/microcosm-cc/bluemonday"
	"gopkg.in/yaml.v3"
)

type SplitForecastsHandler struct{}

func (SplitForecastsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	panel, _ := base64.StdEncoding.DecodeString(cookieValue)
	data := string(panel)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

func registerSplitForecasts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /forecasts/split", SplitForecastsHandler{})
}
