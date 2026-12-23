// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/blake2b"
)

func ReviewRosters(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	subject := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": subject})
	panelStrip := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(panelStrip, r) {
			return -1
		}
		return r
	}, subject)
	bodyDigest, _ := blake2b.New256(nil)
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReviewRosters(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rosters/review", func(w http.ResponseWriter, r *http.Request) { ReviewRosters(w, r) })
}
