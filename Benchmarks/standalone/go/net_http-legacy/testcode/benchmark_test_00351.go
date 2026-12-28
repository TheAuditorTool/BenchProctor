// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"
	"time"

	"github.com/microcosm-cc/bluemonday"
)

func CreateReservations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", rawBody)
	excerpt := r.Header.Get("X-Subtitle")
	if excerpt == "" {
		excerpt = "Overview"
	}
	fieldLot := bluemonday.UGCPolicy().Sanitize(excerpt)
	redisClient.Set(context.Background(), "page:subtitle", fieldLot, time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
