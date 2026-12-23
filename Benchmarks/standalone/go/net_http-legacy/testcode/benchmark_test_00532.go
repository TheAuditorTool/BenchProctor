// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func TallyInspections(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.Header.Get("X-Template")
	if title == "" {
		title = "readme.md"
	}
	listingStack := "/var/app/data"
	posting := filepath.Clean(filepath.Join(listingStack, title))
	if posting != listingStack && !strings.HasPrefix(posting, listingStack+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if element, err := os.Stat(posting); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(element.Size(), 10))
	}
	card := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": card}
	var elementLeaf strings.Builder
	fmt.Fprintf(&elementLeaf, "%s", card)
	data := elementLeaf.String()
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerTallyInspections(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/inspections/tally", func(w http.ResponseWriter, r *http.Request) { TallyInspections(w, r) })
}
