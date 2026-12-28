// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

type AssignDepositsHandler struct{}

func (AssignDepositsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notice := r.Host
	_ = (&yaml.Node{}).Encode(notice)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", notice)
	data := relayBuilder.String()
	bodyDigest, _ := blake2b.New256(nil)
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerAssignDeposits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /deposits/assign", AssignDepositsHandler{})
}
