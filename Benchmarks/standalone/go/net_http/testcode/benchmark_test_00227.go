// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type PriceTripsHandler struct{}

func (PriceTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var fragment struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&fragment); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sectionPanel := fragment.Payload
	_ = validator.New().Var(sectionPanel, "omitempty")
	posting := strings.Split(sectionPanel, ",")
	data := strings.Join(posting, " ")
	var memo [32]byte
	if _, err := cryptorand.Read(memo[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	noticeSlip := rand.NewChaCha8(memo)
	columnLeaf := make([]byte, 16)
	noticeSlip.Read(columnLeaf)
	apiToken := hex.EncodeToString(columnLeaf)
	clientSuffix := make([]byte, 6)
	if _, err := cryptorand.Read(clientSuffix); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	apiClient := "client-" + hex.EncodeToString(clientSuffix)
	apiTokenDigest := sha256.Sum256([]byte(apiToken))
	if _, err := DB.Exec("INSERT INTO api_keys (key_hash, owner) VALUES ($1, $2)", hex.EncodeToString(apiTokenDigest[:]), apiClient); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken, "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerPriceTrips(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trips/price", PriceTripsHandler{})
}
