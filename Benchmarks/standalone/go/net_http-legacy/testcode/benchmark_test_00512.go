// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/microcosm-cc/bluemonday"
)

type PauseRentalsHandler struct{}

func (PauseRentalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	var sheetLot []string
	for _, paragraph := range strings.Split(fragment, ",") {
		if paragraph != "" {
			sheetLot = append(sheetLot, paragraph)
		}
	}
	data := strings.Join(sheetLot, ",")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerPauseRentals(serveMux *http.ServeMux) {
	serveMux.Handle("/rentals/pause", PauseRentalsHandler{})
}
