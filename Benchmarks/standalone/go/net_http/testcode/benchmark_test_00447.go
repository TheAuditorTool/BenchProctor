// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailVouchers(w http.ResponseWriter, r *http.Request) {
	sentence := r.Host
	_, _ = bson.Marshal(bson.M{"value": sentence})
	extentLeaf := strings.Split(sentence, ",")
	data := strings.Join(extentLeaf, " ")
	part := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	apiToken := fmt.Sprintf("%016x", part.Uint64())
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
	RespondJSON(w, http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken})
}

func registerDetailVouchers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vouchers/detail", func(w http.ResponseWriter, r *http.Request) { DetailVouchers(w, r) })
}
