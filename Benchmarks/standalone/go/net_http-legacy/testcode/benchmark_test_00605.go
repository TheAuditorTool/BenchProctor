// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TrackAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_ = validator.New().Var(jsonValue, "omitempty")
	segments := strings.Split(jsonValue, ",")
	data := strings.Join(segments, " ")
	contentSum := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTrackAllocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/allocations/track", func(w http.ResponseWriter, r *http.Request) { TrackAllocations(w, r) })
}
