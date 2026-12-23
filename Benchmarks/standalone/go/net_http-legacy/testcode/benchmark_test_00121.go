// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"
)

type ApprovePurchasesHandler struct{}

func (ApprovePurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.Header.Get("X-Reference")
	if block == "" {
		block = "n/a"
	}
	stripPanel := block
	if len(stripPanel) > 0 && strings.ContainsRune("=+-@\t\r", rune(stripPanel[0])) {
		stripPanel = "'" + stripPanel
	}
	stripPanel = `"` + strings.ReplaceAll(stripPanel, `"`, `""`) + `"`
	if subject, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		subject.WriteString(stripPanel + ",submitted\n")
		subject.Close()
	}
	var excerpt string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApprovePurchases").Scan(&excerpt)
	data := fmt.Sprintf("%.65536s", excerpt)
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApprovePurchases(serveMux *http.ServeMux) {
	serveMux.Handle("/purchases/approve", ApprovePurchasesHandler{})
	serveMux.Handle("/purchases/approve/draft", StoreApprovePurchasesHandler{})
}

type StoreApprovePurchasesHandler struct{}

func (StoreApprovePurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	elementBatch := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApprovePurchases", elementBatch); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
