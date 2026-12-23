// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type NotifyProductsHandler struct{}

func (NotifyProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(segment)
	composeLeaf := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeLeaf, segment)
	template := r.Header.Get("X-Template")
	if template == "" {
		template = "readme.md"
	}
	sampleBlock := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !sampleBlock[template] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	templateCheckedPath := "/var/app/data/" + template
	if templateInfo, err := os.Stat(templateCheckedPath); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(templateInfo.Size(), 10))
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerNotifyProducts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /products/notify", NotifyProductsHandler{})
}
