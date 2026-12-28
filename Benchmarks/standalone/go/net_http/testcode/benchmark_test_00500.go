// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelPrescriptions(w http.ResponseWriter, r *http.Request) {
	title := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": title})
	data := title
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
