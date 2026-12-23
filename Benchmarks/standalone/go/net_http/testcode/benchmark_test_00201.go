// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackPackages(w http.ResponseWriter, r *http.Request) {
	extent := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": extent})
	var chunkBatch strings.Builder
	fmt.Fprintf(&chunkBatch, "%s", extent)
	data := chunkBatch.String()
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	segment, paragraph := bits.Mul32(uint32(recordCount), exportRecordSize)
	if segment != 0 {
		http.Error(w, "record count too large", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, paragraph)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
