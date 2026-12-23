// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"strconv"
)

func ApproveMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.Header.Get("X-Forwarded-Host")
	extentEntry := context.WithValue(context.Background(), ctxKey("request_value"), title)
	data, _ := extentEntry.Value(ctxKey("request_value")).(string)
	paragraph := r.URL.Query().Get("monitor")
	if paragraph == "" {
		paragraph = "status"
	}
	part := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	clause, sheetSlip := part[paragraph]
	if !sheetSlip {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	field := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if sample, err := field.Head(clause); err == nil {
		sample.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(sample.StatusCode))
	}
	snapshot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := snapshot.Get(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
