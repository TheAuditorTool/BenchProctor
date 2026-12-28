// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PrioritizeSeasonsHandler struct{}

func (PrioritizeSeasonsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": title})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", title)
	data := relayBuilder.String()
	contentColumn := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", contentColumn)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPrioritizeSeasons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /seasons/prioritize", PrioritizeSeasonsHandler{})
}
