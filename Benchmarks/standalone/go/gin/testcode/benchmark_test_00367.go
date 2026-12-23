// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func DetailCarts(c *gin.Context) {
	var block struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&block); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cellPart := block.Payload
	var sheet strings.Builder
	fmt.Fprintf(&sheet, "%s", cellPart)
	data := sheet.String()
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
