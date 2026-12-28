// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type SummarizeDonationsHandler struct{}

func (SummarizeDonationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(detail)
	columnGroup := strings.Split(detail, ",")
	for i, strip := range columnGroup {
		columnGroup[i] = strings.TrimSpace(strip)
	}
	data := strings.Join(columnGroup, ",")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerSummarizeDonations(serveMux *http.ServeMux) {
	serveMux.Handle("/donations/summarize", SummarizeDonationsHandler{})
}
