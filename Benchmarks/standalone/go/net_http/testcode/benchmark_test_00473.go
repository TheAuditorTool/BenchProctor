// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ActivateTrainingsHandler struct{}

func (ActivateTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	topic := r.PathValue("id")
	_ = validator.New().Var(topic, "omitempty")
	snapshotCard := strings.Split(topic, ",")
	for i, notice := range snapshotCard {
		snapshotCard[i] = strings.TrimSpace(notice)
	}
	data := strings.Join(snapshotCard, ",")
	item := r.Header.Get("X-Sort")
	if item == "" {
		item = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(item) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?sort=" + url.QueryEscape(item) + ">; rel=\"self\"")
	snapshot := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !snapshot.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trainings/activate/{id}", ActivateTrainingsHandler{})
}
