// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type FinalizeEventsHandler struct{}

func (FinalizeEventsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(title)
	sampleUnit := strings.NewReplacer("\x00", "").Replace
	data := sampleUnit(title)
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerFinalizeEvents(serveMux *http.ServeMux) {
	serveMux.Handle("POST /events/finalize", FinalizeEventsHandler{})
}
