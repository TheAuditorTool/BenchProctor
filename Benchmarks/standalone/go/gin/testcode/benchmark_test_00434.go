// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"strings"

	"github.com/gin-gonic/gin"
)

func RankEstimates(c *gin.Context) {
	userID := c.Query("id")
	data, _ := strings.CutPrefix(userID, "\ufeff")
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
