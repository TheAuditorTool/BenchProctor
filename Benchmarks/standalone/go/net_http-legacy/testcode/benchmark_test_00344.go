// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"

	"github.com/go-playground/validator/v10"
)

type RankProgramsHandler struct{}

func (RankProgramsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Get("Referer")
	_ = validator.New().Var(caption, "omitempty")
	stripPanel, err := url.Parse(caption)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(stripPanel).ServeHTTP(w, r)
}

func registerRankPrograms(serveMux *http.ServeMux) {
	serveMux.Handle("/programs/rank", RankProgramsHandler{})
}
