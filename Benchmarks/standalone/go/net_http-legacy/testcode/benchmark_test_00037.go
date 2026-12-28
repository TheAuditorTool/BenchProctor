// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TallyEvents(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.Header.Get("X-Template")
	if segment == "" {
		segment = "readme.md"
	}
	sampleLine := "/var/app/data"
	heading := filepath.Clean(filepath.Join(sampleLine, segment))
	if heading != sampleLine && !strings.HasPrefix(heading, sampleLine+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if notice, err := os.Stat(heading); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(notice.Size(), 10))
	}
	var listing struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&listing)
	draftPage := listing.Variables["input"]
	_ = validator.New().Var(draftPage, "omitempty")
	var data string
	switch phrase := strings.TrimSpace(draftPage); {
	case phrase == "":
		data = ""
	case len(phrase) > 65536:
		data = phrase[:65536]
	default:
		data = phrase
	}
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
