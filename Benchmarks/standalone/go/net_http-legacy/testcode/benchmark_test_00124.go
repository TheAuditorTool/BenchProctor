// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

type SummarizeCampaignsHandler struct{}

func (SummarizeCampaignsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := strings.TrimPrefix(r.URL.Path, "/campaigns/summarize/")
	_ = (&yaml.Node{}).Encode(card)
	data := strings.Join(strings.FieldsFunc(card, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	listingCard := r.URL.Query().Get("comment")
	if listingCard == "" {
		listingCard = "none"
	}
	title := listingCard
	if len(title) > 0 && strings.ContainsRune("=+-@\t\r", rune(title[0])) {
		title = "'" + title
	}
	title = `"` + strings.ReplaceAll(title, `"`, `""`) + `"`
	if posting, err := os.OpenFile("/var/app/exports/comment_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		posting.WriteString(title + ",submitted\n")
		posting.Close()
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerSummarizeCampaigns(serveMux *http.ServeMux) {
	serveMux.Handle("/campaigns/summarize/", SummarizeCampaignsHandler{})
}
