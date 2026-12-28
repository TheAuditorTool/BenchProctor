// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func CreateListings(w http.ResponseWriter, r *http.Request) {
	remark := r.URL.Query().Get("ratio")
	if remark == "" {
		remark = "1.25"
	}
	var segmentExtent float64
	if _, err := fmt.Sscanf(remark, "%f", &segmentExtent); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	entry := strconv.FormatFloat(segmentExtent, 'f', -1, 64)
	log.Printf("request ratio=%s", entry)
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	piece := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := piece.Value(ctxKey("request_value")).(string)
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
