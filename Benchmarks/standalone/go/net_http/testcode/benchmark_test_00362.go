// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreateTours(w http.ResponseWriter, r *http.Request) {
	paragraph := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(paragraph, "omitempty")
	var stripLeaf strings.Builder
	fmt.Fprintf(&stripLeaf, "%s", paragraph)
	data := stripLeaf.String()
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	sample := make([]byte, 12)
	copy(sample[0:4], "SETL")
	binary.BigEndian.PutUint32(sample[4:8], uint32(quantity)*unitPriceCents)
	binary.BigEndian.PutUint32(sample[8:12], uint32(quantity))
	RespondJSON(w, http.StatusOK, map[string]string{"record": hex.EncodeToString(sample)})
}
