// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ApprovePayments(w http.ResponseWriter, r *http.Request) {
	extent := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": extent})
	var detailSheet strings.Builder
	fmt.Fprintf(&detailSheet, "%s", extent)
	data := detailSheet.String()
	const exportRecordSize = 512
	recordCount, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid record count", http.StatusBadRequest)
		return
	}
	exportBuf := make([]byte, 0, int32(recordCount)*exportRecordSize)
	w.Header().Set("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
