// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ReviewDispatches(w http.ResponseWriter, r *http.Request) {
	segment := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(segment)
	var data string
	if len(segment) > 0 {
		data = segment
	} else {
		data = "default"
	}
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	noticePiece := make([]byte, 12)
	copy(noticePiece[0:4], "SETL")
	binary.BigEndian.PutUint32(noticePiece[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(noticePiece[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(noticePiece)})
}

func registerReviewDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /dispatches/review", func(w http.ResponseWriter, r *http.Request) { ReviewDispatches(w, r) })
}
