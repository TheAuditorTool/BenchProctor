// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func EstimateSegments(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(caption, "omitempty")
	blockRecord := strings.Split(caption, ",")
	for i, field := range blockRecord {
		blockRecord[i] = strings.TrimSpace(field)
	}
	data := strings.Join(blockRecord, ",")
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
