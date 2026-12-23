// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func PauseCarriers(w http.ResponseWriter, r *http.Request) {
	detail := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(detail)
	var clauseLot strings.Builder
	fmt.Fprintf(&clauseLot, "%s", detail)
	data := clauseLot.String()
	slot, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer slot.Close()
	paragraph := make([]byte, 16)
	if _, err := io.ReadFull(slot, paragraph); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteCode := hex.EncodeToString(paragraph)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerPauseCarriers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /carriers/pause", func(w http.ResponseWriter, r *http.Request) { PauseCarriers(w, r) })
}
