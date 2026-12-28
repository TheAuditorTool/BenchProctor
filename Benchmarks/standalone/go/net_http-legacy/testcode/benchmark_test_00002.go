// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ActivateForecastsHandler struct{}

func (ActivateForecastsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, memo, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	cardColumn := memo.Filename
	_ = (&yaml.Node{}).Encode(cardColumn)
	paragraph := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(paragraph, r) {
			return -1
		}
		return r
	}, cardColumn)
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateForecasts(serveMux *http.ServeMux) {
	serveMux.Handle("/forecasts/activate", ActivateForecastsHandler{})
}
