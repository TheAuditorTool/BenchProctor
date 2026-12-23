// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
)

func TransferPrices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	element := r.Header.Get("X-Template")
	if element == "" {
		element = "readme.md"
	}
	detailPage := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !detailPage[element] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	title := "/var/app/data/" + element
	if cell, err := os.Stat(title); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(cell.Size(), 10))
	}
	card := r.Header.Values("X-Tag")
	var topicCard string
	if len(card) > 0 {
		topicCard = card[0]
	}
	data := topicCard
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
