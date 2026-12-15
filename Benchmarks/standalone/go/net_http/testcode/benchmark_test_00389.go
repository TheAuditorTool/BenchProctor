// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ShowLocations(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	data, unquoteErr := strconv.Unquote(pathValue)
	if unquoteErr != nil {
		data = pathValue
	}
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	log.Printf("User action: %s", boundedVal)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
