// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileBookings(c *gin.Context) {
	section := c.Param("id")
	_ = (&yaml.Node{}).Encode(section)
	data := strings.Join(strings.FieldsFunc(section, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	fieldPage := data
	if len(fieldPage) > 0 && strings.ContainsRune("=+-@\t\r", rune(fieldPage[0])) {
		fieldPage = "'" + fieldPage
	}
	fieldPage = `"` + strings.ReplaceAll(fieldPage, `"`, `""`) + `"`
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + fieldPage + ",active\r\n"))
}
