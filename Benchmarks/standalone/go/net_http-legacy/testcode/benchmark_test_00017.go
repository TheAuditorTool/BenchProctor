// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

type TrackTransfersHandler struct{}

func (TrackTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(panel)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(panel)
	data := draftBuf.String()
	cardPart := md4.New()
	cardPart.Write([]byte(data))
	hashStr := hex.EncodeToString(cardPart.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTrackTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("/transfers/track", TrackTransfersHandler{})
}
