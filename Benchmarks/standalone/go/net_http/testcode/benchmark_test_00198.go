// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

type FinalizeReceiptsHandler struct{}

func (FinalizeReceiptsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	heading := reqBody.Payload
	_ = (&yaml.Node{}).Encode(heading)
	titleExtent := strings.Split(heading, ",")
	for i, entry := range titleExtent {
		titleExtent[i] = strings.TrimSpace(entry)
	}
	data := strings.Join(titleExtent, ",")
	title := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	posting := title[data]
	fragmentPart := posting.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": fragmentPart})
}

func registerFinalizeReceipts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /receipts/finalize", FinalizeReceiptsHandler{})
}
