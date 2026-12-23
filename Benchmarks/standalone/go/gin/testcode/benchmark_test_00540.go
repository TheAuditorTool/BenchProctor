// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type AssignBalancesHandler struct{}

func (AssignBalancesHandler) handle(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	data := strings.Join(strings.FieldsFunc(headerValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	excerpt := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	fieldRecord, topic := excerpt[data]
	if !topic {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(fieldRecord) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
