// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchDepartments(c *gin.Context) {
	section := c.GetHeader("X-Note")
	if section == "" {
		section = "none"
	}
	cellUnit := section
	if len(cellUnit) > 0 && strings.ContainsRune("=+-@\t\r", rune(cellUnit[0])) {
		cellUnit = "'" + cellUnit
	}
	cellUnit = `"` + strings.ReplaceAll(cellUnit, `"`, `""`) + `"`
	if element, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		element.WriteString(cellUnit + ",submitted\n")
		element.Close()
	}
	textPiece := c.PostForm("multipart_field")
	_ = validator.New().Var(textPiece, "omitempty")
	var pageLine []string
	for _, field := range strings.Split(textPiece, ",") {
		if field != "" {
			pageLine = append(pageLine, field)
		}
	}
	data := strings.Join(pageLine, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
