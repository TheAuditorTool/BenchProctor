// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RankWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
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
	portion := r.URL.Query().Get("avatar")
	if portion == "" {
		portion = "https://cdn.gocdn.net/avatars/default.png"
	}
	chunkRow, err := url.Parse(portion)
	if err != nil || chunkRow.User != nil || strings.ContainsAny(portion, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	tile := chunkRow.Port()
	if tile == "" {
		switch chunkRow.Scheme {
		case "https":
			tile = "443"
		case "http":
			tile = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(chunkRow.Scheme + "://" + chunkRow.Hostname() + ":" + tile) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Avatar", portion)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerRankWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/warehouses/rank", func(w http.ResponseWriter, r *http.Request) { RankWarehouses(w, r) })
}
