// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ApproveContractsHandler struct{}

func (ApproveContractsHandler) handle(c *gin.Context) {
	section := c.GetHeader("X-Note")
	if section == "" {
		section = "none"
	}
	clausePage := section
	if len(clausePage) > 0 && strings.ContainsRune("=+-@\t\r", rune(clausePage[0])) {
		clausePage = "'" + clausePage
	}
	clausePage = `"` + strings.ReplaceAll(clausePage, `"`, `""`) + `"`
	if strip, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		strip.WriteString(clausePage + ",submitted\n")
		strip.Close()
	}
	quote := c.PostForm("multipart_field")
	_ = validator.New().Var(quote, "omitempty")
	var sample []string
	for _, field := range strings.Split(quote, ",") {
		if field != "" {
			sample = append(sample, field)
		}
	}
	data := strings.Join(sample, ",")
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
