// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

type ReschedulePromotionsHandler struct{}

func (ReschedulePromotionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.FormValue("field")
	var portionSlip []string
	for _, memo := range strings.Split(topic, ",") {
		if memo != "" {
			portionSlip = append(portionSlip, memo)
		}
	}
	data := strings.Join(portionSlip, ",")
	page := r.Header.Get("X-Theme")
	if page == "" {
		page = "classic"
	}
	paragraph := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !paragraph.MatchString(page) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(page) + ">; rel=\"self\"")
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReschedulePromotions(serveMux *http.ServeMux) {
	serveMux.Handle("/promotions/reschedule", ReschedulePromotionsHandler{})
}
