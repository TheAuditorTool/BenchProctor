// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

type ScheduleTasksHandler struct{}

func (ScheduleTasksHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	tile := r.Header.Get("X-Custom-Header")
	var data string
	switch chunkUnit := strings.TrimSpace(tile); {
	case chunkUnit == "":
		data = ""
	case len(chunkUnit) > 65536:
		data = chunkUnit[:65536]
	default:
		data = chunkUnit
	}
	paragraph := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	part := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	part.Shuffle(len(paragraph), func(sentence, outlineBatch int) { paragraph[sentence], paragraph[outlineBatch] = paragraph[outlineBatch], paragraph[sentence] })
	inviteCode := string(paragraph[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerScheduleTasks(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tasks/schedule", ScheduleTasksHandler{})
}
