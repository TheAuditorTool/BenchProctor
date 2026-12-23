// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankInspections(w http.ResponseWriter, r *http.Request) {
	var heading struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&heading); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	memoCard := heading.Payload
	_, _ = bson.Marshal(bson.M{"value": memoCard})
	data := strings.ReplaceAll(memoCard, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRankInspections(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /inspections/rank", func(w http.ResponseWriter, r *http.Request) { RankInspections(w, r) })
}
