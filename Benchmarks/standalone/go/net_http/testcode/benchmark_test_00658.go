// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type UpdatePurchasesHandler struct{}

func (UpdatePurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	data := strings.Join(strings.FieldsFunc(pathValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var _num int
	if _, _err := fmt.Sscanf(data, "%d", &_num); _err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.Itoa(max(0, min(_num, 2147483647)))
	requested, err := strconv.Atoi(boundedVal)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	allocated := int32(requested + 1)
	w.Header().Set("X-Alloc-Size", strconv.Itoa(int(allocated)))
}

func registerUpdatePurchases(serveMux *http.ServeMux) {
	serveMux.Handle("POST /purchases/update/{id}", UpdatePurchasesHandler{})
}
