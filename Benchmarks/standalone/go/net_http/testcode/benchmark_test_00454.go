// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
)

func PlanReservations(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	hash := md5.Sum([]byte(pathValue))
	hashStr := fmt.Sprintf("%x", hash)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
