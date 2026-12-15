// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"math"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewPartners(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(pathValue)
	data := draftBuf.String()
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
