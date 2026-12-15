// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeFacilities(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	data, unquoteErr := strconv.Unquote(pathValue)
	if unquoteErr != nil {
		data = pathValue
	}
	requested, _ := strconv.Atoi(data)
	wrapped := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(wrapped)))
}
