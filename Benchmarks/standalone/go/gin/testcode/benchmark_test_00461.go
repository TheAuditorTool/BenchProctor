// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ApprovePackagesHandler struct{}

func (ApprovePackagesHandler) handle(c *gin.Context) {
	part, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageUnit := string(part)
	data := strings.TrimFunc(pageUnit, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
