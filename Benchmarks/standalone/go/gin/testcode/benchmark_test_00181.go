// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func SettleWarehouses(c *gin.Context) {
	summary, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	quoteRow := string(summary)
	data := strings.TrimFunc(quoteRow, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	block := data
	if len(block) > 0 && strings.ContainsRune("=+-@\t\r", rune(block[0])) {
		block = "'" + block
	}
	block = `"` + strings.ReplaceAll(block, `"`, `""`) + `"`
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + block + ",active\r\n"))
}
