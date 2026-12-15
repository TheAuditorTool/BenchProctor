// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

func UnlockTasks(w http.ResponseWriter, r *http.Request) {
	hostValue := r.Host
	data := strings.Join(strings.FieldsFunc(hostValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerUnlockTasks(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tasks/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockTasks(w, r) })
}
