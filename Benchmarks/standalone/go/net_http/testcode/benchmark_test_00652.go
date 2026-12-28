// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func TransferGuests(w http.ResponseWriter, r *http.Request) {
	remark := r.URL.Query().Get("ratio")
	if remark == "" {
		remark = "1.25"
	}
	var noteLine float64
	if _, err := fmt.Sscanf(remark, "%f", &noteLine); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	note := strconv.FormatFloat(noteLine, 'f', -1, 64)
	log.Printf("request ratio=%s", note)
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	recordLeaf := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := recordLeaf.Value(ctxKey("request_value")).(string)
	segmentRecord := strings.ToLower(data)
	if !strings.HasPrefix(segmentRecord, "t") && !strings.HasPrefix(segmentRecord, "f") && segmentRecord != "1" && segmentRecord != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	itemBlock := strconv.FormatBool(strings.HasPrefix(segmentRecord, "t") || segmentRecord == "1")
	log.Printf("User action: %s", itemBlock)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
