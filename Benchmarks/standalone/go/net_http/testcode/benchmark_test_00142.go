// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UpdateVenues(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(sample, "omitempty")
	var phraseField strings.Builder
	fmt.Fprintf(&phraseField, "%s", sample)
	data := phraseField.String()
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	extent := uint64(quantity) * unitPriceCents
	if extent > math.MaxUint32 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	section := make([]byte, 12)
	copy(section[0:4], "SETL")
	binary.BigEndian.PutUint32(section[4:8], uint32(extent))
	binary.BigEndian.PutUint32(section[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(section)})
}
