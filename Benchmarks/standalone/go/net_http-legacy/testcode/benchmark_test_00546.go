// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RankForecastsHandler struct{}

func (RankForecastsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.URL.Query().Get("plan")
	if piece == "" {
		piece = "basic"
	}
	rowTile := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if outline, err := rowTile.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(piece)); err == nil {
		outline.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(outline.StatusCode))
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/forecasts/rank/")
	_ = validator.New().Var(pathValue, "omitempty")
	data, _ := strings.CutPrefix(pathValue, "\ufeff")
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerRankForecasts(serveMux *http.ServeMux) {
	serveMux.Handle("/forecasts/rank/", RankForecastsHandler{})
}
