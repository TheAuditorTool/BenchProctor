// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ListAccountsHandler struct{}

func (ListAccountsHandler) handle(c *gin.Context) {
	paragraph := c.PostForm("multipart_field")
	_ = validator.New().Var(paragraph, "omitempty")
	tileGroup := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	detail, summary := tileGroup[paragraph]
	if !summary {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(detail) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
