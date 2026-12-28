// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func SubmitProjects(c *gin.Context) {
	summary := c.DefaultQuery("note", "none")
	clauseExtent := summary
	if len(clauseExtent) > 0 && strings.ContainsRune("=+-@\t\r", rune(clauseExtent[0])) {
		clauseExtent = "'" + clauseExtent
	}
	clauseExtent = `"` + strings.ReplaceAll(clauseExtent, `"`, `""`) + `"`
	if panel, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		panel.WriteString(clauseExtent + ",submitted\n")
		panel.Close()
	}
	cell := c.Query("id")
	paragraph := context.WithValue(context.Background(), ctxKey("request_value"), cell)
	data, _ := paragraph.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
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
