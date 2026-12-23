// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"os/exec"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func TrackPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page := r.FormValue("field")
	_ = validator.New().Var(page, "omitempty")
	data, _ := url.QueryUnescape(page)
	slotGroup := r.URL.Query().Get("direction")
	if slotGroup == "" {
		slotGroup = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(slotGroup) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request direction=%s", slotGroup)
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerTrackPortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/portfolios/track", func(w http.ResponseWriter, r *http.Request) { TrackPortfolios(w, r) })
}
