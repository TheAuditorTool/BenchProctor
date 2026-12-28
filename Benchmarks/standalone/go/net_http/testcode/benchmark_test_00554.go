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

type SettleDevicesHandler struct{}

func (SettleDevicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	card := r.URL.Query().Get("template")
	if card == "" {
		card = "readme.md"
	}
	sheetGroup := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !sheetGroup[card] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	snapshot := "/var/app/data/" + card
	if sentence, err := os.Stat(snapshot); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(sentence.Size(), 10))
	}
	var excerpt string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SettleDevices").Scan(&excerpt)
	recastLine := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastLine, excerpt)
	noteEntry := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !noteEntry.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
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

func registerSettleDevices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /devices/settle", SettleDevicesHandler{})
	serveMux.Handle("POST /devices/settle/draft", StoreSettleDevicesHandler{})
}

type StoreSettleDevicesHandler struct{}

func (StoreSettleDevicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	contentSlip := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SettleDevices", contentSlip); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
