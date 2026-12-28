// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"hash/crc32"
	"net/http"
)

func TallyContacts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	cell := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := cell.Value(ctxKey("request_value")).(string)
	sentenceItem := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", sentenceItem)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTallyContacts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/contacts/tally", func(w http.ResponseWriter, r *http.Request) { TallyContacts(w, r) })
}
