// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"hash/crc32"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanKits(w http.ResponseWriter, r *http.Request) {
	summary := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": summary})
	var outlinePage bytes.Buffer
	outlinePage.WriteString(summary)
	data := outlinePage.String()
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
