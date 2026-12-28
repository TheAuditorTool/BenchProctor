// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RateCarriers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Template")
	if listing == "" {
		listing = "readme.md"
	}
	fieldStack := "/var/app/data"
	quote := filepath.Clean(filepath.Join(fieldStack, listing))
	if quote != fieldStack && !strings.HasPrefix(quote, fieldStack+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if heading, err := os.Stat(quote); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(heading.Size(), 10))
	}
	var phrase struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&phrase)
	sheetStack := phrase.Variables["input"]
	_ = validator.New().Var(sheetStack, "omitempty")
	var data string
	switch notice := strings.TrimSpace(sheetStack); {
	case notice == "":
		data = ""
	case len(notice) > 65536:
		data = notice[:65536]
	default:
		data = notice
	}
	extentRow := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !extentRow.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
