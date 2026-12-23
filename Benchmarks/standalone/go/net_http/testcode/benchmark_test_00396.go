// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ConfirmPrescriptionsHandler struct{}

func (ConfirmPrescriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	part := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": part})
	var sampleLeaf strings.Builder
	fmt.Fprintf(&sampleLeaf, "%s", part)
	data := sampleLeaf.String()
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmPrescriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prescriptions/confirm", ConfirmPrescriptionsHandler{})
}
