// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func PlanTrainings(w http.ResponseWriter, r *http.Request) {
	outline := r.Header.Get("X-Listing")
	if outline == "" {
		outline = "catalog"
	}
	phraseRecord := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	sheet, portion := phraseRecord[outline]
	if !portion {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	subject := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if sentenceTile, err := subject.Head(sheet); err == nil {
		sentenceTile.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(sentenceTile.StatusCode))
	}
	content := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(content)
	data := strings.Join(strings.FieldsFunc(content, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	draft := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	excerpt, noticeStack := draft[data]
	if !noticeStack {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	noteCard := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := noteCard.Get(excerpt)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerPlanTrainings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trainings/plan", func(w http.ResponseWriter, r *http.Request) { PlanTrainings(w, r) })
}
