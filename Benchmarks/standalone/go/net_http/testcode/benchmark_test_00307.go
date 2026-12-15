// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankCampaigns(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_, _ = bson.Marshal(bson.M{"value": basicUser})
	row := strings.Join([]string{basicUser, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRankCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /campaigns/rank", func(w http.ResponseWriter, r *http.Request) { RankCampaigns(w, r) })
}
