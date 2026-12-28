// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func DetailEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	draftLeaf := string(listing)
	_ = jwt.MapClaims{"value": draftLeaf}
	data := strings.Join(strings.FieldsFunc(draftLeaf, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	topic := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", topic)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerDetailEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/estimates/detail", func(w http.ResponseWriter, r *http.Request) { DetailEstimates(w, r) })
}
