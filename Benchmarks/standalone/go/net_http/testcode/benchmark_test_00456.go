// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func AssignProjects(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	var data string
	if len(graphqlVar) > 0 {
		data = graphqlVar
	} else {
		data = "default"
	}
	draft := r.Header.Get("X-Banner")
	if draft == "" {
		draft = "index.html"
	}
	chunkBlock := "/var/app/data"
	detail := filepath.Clean(filepath.Join(chunkBlock, draft))
	record, err := filepath.EvalSymlinks(detail)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if record != chunkBlock && !strings.HasPrefix(record, chunkBlock+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if segment, err := os.Stat(record); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(segment.Size(), 10))
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
