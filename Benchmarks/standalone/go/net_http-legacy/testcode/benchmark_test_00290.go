// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func ResumeCampaigns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var data string
	if headerValue != "" {
		data = headerValue
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerResumeCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/campaigns/resume", func(w http.ResponseWriter, r *http.Request) { ResumeCampaigns(w, r) })
}
