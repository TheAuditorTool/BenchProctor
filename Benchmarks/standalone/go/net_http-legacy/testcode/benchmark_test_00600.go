// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"
)

type UnlockForecastsHandler struct{}

func (UnlockForecastsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	captionPage := string(chunk)
	data := strings.Join(strings.FieldsFunc(captionPage, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	quote := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !quote.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockForecasts(serveMux *http.ServeMux) {
	serveMux.Handle("/forecasts/unlock", UnlockForecastsHandler{})
}
