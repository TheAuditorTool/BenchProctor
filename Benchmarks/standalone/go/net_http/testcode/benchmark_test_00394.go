// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type FinalizeShipmentsHandler struct{}

func (FinalizeShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": section})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", section)
	data := relayBuilder.String()
	excerptSlip := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", excerptSlip)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerFinalizeShipments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shipments/finalize", FinalizeShipmentsHandler{})
}
