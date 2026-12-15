// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"golang.org/x/crypto/sha3"
	"gopkg.in/yaml.v3"
)

func RescheduleGuests(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := fmt.Sprintf("%.65536s", multipartValue)
	bodyDigest := sha3.New256()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRescheduleGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/guests/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleGuests(w, r) })
}
