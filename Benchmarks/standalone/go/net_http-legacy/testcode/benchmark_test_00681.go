// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ExtendPromotionsHandler struct{}

func (ExtendPromotionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var field struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&field)
	extentLine := field.Variables["input"]
	_ = (&yaml.Node{}).Encode(extentLine)
	var data string
	switch caption := strings.TrimSpace(extentLine); {
	case caption == "":
		data = ""
	case len(caption) > 65536:
		data = caption[:65536]
	default:
		data = caption
	}
	part := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := part.Get(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerExtendPromotions(serveMux *http.ServeMux) {
	serveMux.Handle("/promotions/extend", ExtendPromotionsHandler{})
}
