// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

type TransferBudgetsHandler struct{}

func (TransferBudgetsHandler) handle(c *gin.Context) {
	fragment := c.Param("id")
	tidySlip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidySlip, fragment)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}
