// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type SubmitRegistrationsHandler struct{}

func (SubmitRegistrationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	card := string(rawBytes)
	_ = jwt.MapClaims{"value": card}
	data := strings.TrimFunc(card, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream != nil {
		upstreamHost := upstream.Host
		RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
	} else {
		http.Error(w, "unknown service", http.StatusNotFound)
	}
}

func registerSubmitRegistrations(serveMux *http.ServeMux) {
	serveMux.Handle("/registrations/submit", SubmitRegistrationsHandler{})
}
