// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"math/bits"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func LockVisits(w http.ResponseWriter, r *http.Request) {
	part := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(part)
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	listingLine, segment := bits.Mul32(uint32(quantity), unitPriceCents)
	if listingLine != 0 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	section := make([]byte, 12)
	copy(section[0:4], "SETL")
	binary.BigEndian.PutUint32(section[4:8], segment)
	binary.BigEndian.PutUint32(section[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(section)})
}

func registerLockVisits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /visits/lock", func(w http.ResponseWriter, r *http.Request) { LockVisits(w, r) })
}
