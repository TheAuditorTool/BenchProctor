// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/microcosm-cc/bluemonday"
)

func SubmitPurchases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	signoff := r.URL.Query().Get("signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	signoffProcessed := bluemonday.UGCPolicy().Sanitize(signoff)
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	fragment := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": fragment}
	var fieldColumn []string
	for _, posting := range strings.Split(fragment, ",") {
		if posting != "" {
			fieldColumn = append(fieldColumn, posting)
		}
	}
	data := strings.Join(fieldColumn, ",")
	summary := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !summary.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
