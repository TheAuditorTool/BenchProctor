// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"strconv"
	"strings"
	"syscall"
)

func ReserveTenants(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReserveTenants").Scan(&storedValue)
	var fields []string
	for _, field := range strings.Split(storedValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	pid, err := syscall.ForkExec("/usr/bin/wc", []string{"wc", "-l", "--", data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	var spawnStatus syscall.WaitStatus
	if _, err := syscall.Wait4(pid, &spawnStatus, 0, nil); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"exit": strconv.Itoa(spawnStatus.ExitStatus())})
}

func registerReserveTenants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tenants/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveTenants(w, r) })
	serveMux.HandleFunc("POST /tenants/reserve/draft", func(w http.ResponseWriter, r *http.Request) { StoreReserveTenants(w, r) })
}

func StoreReserveTenants(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReserveTenants", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
