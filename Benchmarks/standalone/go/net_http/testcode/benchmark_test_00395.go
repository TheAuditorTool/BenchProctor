// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

func ScheduleDevices(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("Authorization")
	noticePiece := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(noticePiece, r) {
			return -1
		}
		return r
	}, slot)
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

func registerScheduleDevices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /devices/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleDevices(w, r) })
}
