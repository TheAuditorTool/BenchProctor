// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func CancelQuotes(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	data := refererValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	piece := c.DefaultQuery("comment", "none")
	segmentLine := piece
	if len(segmentLine) > 0 && strings.ContainsRune("=+-@\t\r", rune(segmentLine[0])) {
		segmentLine = "'" + segmentLine
	}
	segmentLine = `"` + strings.ReplaceAll(segmentLine, `"`, `""`) + `"`
	if caption, err := os.OpenFile("/var/app/exports/comment_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		caption.WriteString(segmentLine + ",submitted\n")
		caption.Close()
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCancelQuotes(r gin.IRouter) {
	r.Group("/quotes").POST("/cancel", CancelQuotes)
}
