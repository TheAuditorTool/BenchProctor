// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ExtendFleetsHandler struct{}

func (ExtendFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var item struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&item); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	passageField := item.Payload
	_, _ = bson.Marshal(bson.M{"value": passageField})
	var data string
	switch strip := strings.TrimSpace(passageField); {
	case strip == "":
		data = ""
	case len(strip) > 65536:
		data = strip[:65536]
	default:
		data = strip
	}
	passage := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	noteGroup, noteLine := passage[data]
	if !noteLine {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(noteGroup)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerExtendFleets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /fleets/extend", ExtendFleetsHandler{})
}
