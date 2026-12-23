// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailCustomers(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	noteRow := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(noteRow, r) {
			return -1
		}
		return r
	}, nestedValue)
	sentence := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	part := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	part.Shuffle(len(sentence), func(strip, segmentSheet int) { sentence[strip], sentence[segmentSheet] = sentence[segmentSheet], sentence[strip] })
	inviteCode := string(sentence[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerDetailCustomers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /customers/detail", func(w http.ResponseWriter, r *http.Request) { DetailCustomers(w, r) })
}
