// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PrioritizeAddressesHandler struct{}

func (PrioritizeAddressesHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := strings.TrimFunc(pathValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(processed) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
