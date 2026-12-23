// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"regexp"
	"strconv"
	"time"

	"github.com/go-playground/validator/v10"
)

func FinalizeLessons(w http.ResponseWriter, r *http.Request) {
	var part struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&part)
	excerptSlip := part.Variables["input"]
	_ = validator.New().Var(excerptSlip, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(excerptSlip)[1]
	resetToken := strconv.FormatInt(time.Now().UnixNano(), 36)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerFinalizeLessons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /lessons/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeLessons(w, r) })
}
