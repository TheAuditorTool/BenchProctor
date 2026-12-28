// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math/bits"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ArchiveCustomers(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	posting := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := posting.Value(ctxKey("request_value")).(string)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	draftExtent, slotBatch := bits.Add32(uint32(requested), 1, 0)
	if slotBatch != 0 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(uint64(draftExtent), 10))
}
