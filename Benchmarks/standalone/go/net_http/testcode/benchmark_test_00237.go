// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReconcileBidsHandler struct{}

func (ReconcileBidsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	var card map[string]interface{}
	json.Unmarshal([]byte(jsonValue), &card)
	data, _ := card["value"].(string)
	textTile := r.URL.Query().Get("preset")
	if textTile == "" {
		textTile = "config.json"
	}
	snapshot := filepath.Join("/var/app/data", filepath.Base(textTile))
	if sample, err := os.Stat(snapshot); err == nil {
		w.Header().Set("X-Preset-Size", strconv.FormatInt(sample.Size(), 10))
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReconcileBids(serveMux *http.ServeMux) {
	serveMux.Handle("POST /bids/reconcile", ReconcileBidsHandler{})
}
