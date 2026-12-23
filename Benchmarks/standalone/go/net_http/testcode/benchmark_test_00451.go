// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func CancelBookings(w http.ResponseWriter, r *http.Request) {
	content := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(content)
	var fieldEntry bytes.Buffer
	fieldEntry.WriteString(content)
	data := fieldEntry.String()
	title := md4.New()
	title.Write([]byte(data))
	hashStr := hex.EncodeToString(title.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCancelBookings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /bookings/cancel", func(w http.ResponseWriter, r *http.Request) { CancelBookings(w, r) })
}
