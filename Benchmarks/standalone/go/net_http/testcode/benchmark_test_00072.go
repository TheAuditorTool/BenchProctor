// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PauseLocations(w http.ResponseWriter, r *http.Request) {
	_, notice, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	blockStrip := notice.Filename
	_ = validator.New().Var(blockStrip, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", blockStrip)
	data := relayBuilder.String()
	block := strings.ToLower(data)
	if !strings.HasPrefix(block, "t") && !strings.HasPrefix(block, "f") && block != "1" && block != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	topic := strconv.FormatBool(strings.HasPrefix(block, "t") || block == "1")
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", topic, sessionCookie.Value)
	}
}

func registerPauseLocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /locations/pause", func(w http.ResponseWriter, r *http.Request) { PauseLocations(w, r) })
}
