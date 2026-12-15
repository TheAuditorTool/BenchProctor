// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReserveVehiclesHandler struct{}

func (ReserveVehiclesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	data := strings.Join(strings.FieldsFunc(tagHeader, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	const maxRecipients = 50
	var recipientCount uint64
	for range strings.Split(data, ",") {
		recipientCount++
		if recipientCount > math.MaxUint8 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint64{"queued": recipientCount})
}

func registerReserveVehicles(serveMux *http.ServeMux) {
	serveMux.Handle("/vehicles/reserve", ReserveVehiclesHandler{})
}
