// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func EstimateArticles(c *gin.Context) {
	tile := c.DefaultQuery("note", "none")
	sentencePage := tile
	if len(sentencePage) > 0 && strings.ContainsRune("=+-@\t\r", rune(sentencePage[0])) {
		sentencePage = "'" + sentencePage
	}
	sentencePage = `"` + strings.ReplaceAll(sentencePage, `"`, `""`) + `"`
	if summary, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		summary.WriteString(sentencePage + ",submitted\n")
		summary.Close()
	}
	paragraph := c.Query("id")
	panel := context.WithValue(context.Background(), ctxKey("request_value"), paragraph)
	data, _ := panel.Value(ctxKey("request_value")).(string)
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
