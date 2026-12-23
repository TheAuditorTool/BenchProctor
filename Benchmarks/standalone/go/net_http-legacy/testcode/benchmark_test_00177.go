// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os/exec"
	"regexp"

	"gopkg.in/yaml.v3"
)

func RankLessons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	textRecord := string(cell)
	_ = (&yaml.Node{}).Encode(textRecord)
	var data string
	if textRecord != "" {
		data = textRecord
	}
	page := r.URL.Query().Get("channel")
	if page == "" {
		page = "retail"
	}
	exec.Command("logger", "-t", "report-api", "--", page).Run()
	column := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !column.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerRankLessons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/lessons/rank", func(w http.ResponseWriter, r *http.Request) { RankLessons(w, r) })
}
