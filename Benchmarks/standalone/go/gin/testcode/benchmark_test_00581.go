// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func MergeTeams(c *gin.Context) {
	piece := c.GetHeader("X-Reference")
	if piece == "" {
		piece = "n/a"
	}
	textPage := piece
	if len(textPage) > 0 && strings.ContainsRune("=+-@\t\r", rune(textPage[0])) {
		textPage = "'" + textPage
	}
	textPage = `"` + strings.ReplaceAll(textPage, `"`, `""`) + `"`
	if content, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		content.WriteString(textPage + ",submitted\n")
		content.Close()
	}
	sentence := c.GetHeader("X-Forwarded-Host")
	snapshot := context.WithValue(context.Background(), ctxKey("request_value"), sentence)
	data, _ := snapshot.Value(ctxKey("request_value")).(string)
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}
