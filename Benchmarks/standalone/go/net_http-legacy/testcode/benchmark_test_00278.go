// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func TrackArticles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fragmentItem := string(paragraph)
	_ = (&yaml.Node{}).Encode(fragmentItem)
	snapshot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(snapshot, r) {
			return -1
		}
		return r
	}, fragmentItem)
	title, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	title.Header.Set("Accept", "application/json")
	clause := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := clause.Do(title)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerTrackArticles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/articles/track", func(w http.ResponseWriter, r *http.Request) { TrackArticles(w, r) })
}
