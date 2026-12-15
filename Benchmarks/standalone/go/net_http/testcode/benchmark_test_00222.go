// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SuspendPrograms(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data := fmt.Sprintf("%.65536s", originValue)
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}

func registerSuspendPrograms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /programs/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendPrograms(w, r) })
}
