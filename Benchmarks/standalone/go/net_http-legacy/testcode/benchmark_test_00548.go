// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/sha3"
	"gopkg.in/yaml.v3"
)

type PublishItinerariesHandler struct{}

func (PublishItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(topic)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(topic)
	data := draftBuf.String()
	pageRecord := sha3.New256()
	pageRecord.Write([]byte(data))
	hashStr := hex.EncodeToString(pageRecord.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPublishItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("/itineraries/publish", PublishItinerariesHandler{})
}
