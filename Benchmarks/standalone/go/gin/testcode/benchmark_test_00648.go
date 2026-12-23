// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func FinalizeTimesheets(c *gin.Context) {
	var sheet struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&sheet); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	itemColumn := sheet.Payload
	var entry strings.Builder
	fmt.Fprintf(&entry, "%s", itemColumn)
	data := entry.String()
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
