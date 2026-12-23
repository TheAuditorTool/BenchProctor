// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeParcels(c *gin.Context) {
	part := c.Query("id")
	data := strings.Join(strings.FieldsFunc(part, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	rowItem := data
	if len(rowItem) > 0 && strings.ContainsRune("=+-@\t\r", rune(rowItem[0])) {
		rowItem = "'" + rowItem
	}
	rowItem = `"` + strings.ReplaceAll(rowItem, `"`, `""`) + `"`
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + rowItem + ",active\r\n"))
}
