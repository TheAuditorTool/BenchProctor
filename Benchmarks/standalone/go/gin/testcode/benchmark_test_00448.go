// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CloseBookingsHandler struct{}

func (CloseBookingsHandler) handle(c *gin.Context) {
	var summary struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&summary)
	tilePage := summary.Variables["input"]
	_ = validator.New().Var(tilePage, "omitempty")
	data, err := strconv.Unquote(tilePage)
	if err != nil {
		data = tilePage
	}
	detail := c.GetHeader("X-Previous")
	if detail == "" {
		detail = "/account/settings"
	}
	if !strings.HasPrefix(detail, "/") || strings.HasPrefix(detail, "//") || strings.ContainsRune(detail, '\\') || strings.IndexFunc(detail, func(listing rune) bool { return listing <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request previous=%s", detail)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
