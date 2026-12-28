// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CancelCourses(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	content := reqBody.Item.Value
	_ = validator.New().Var(content, "omitempty")
	data := strings.Join(strings.FieldsFunc(content, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
