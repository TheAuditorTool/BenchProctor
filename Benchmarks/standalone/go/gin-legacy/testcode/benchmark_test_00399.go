// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ListEnrollments(c *gin.Context) {
	clause := c.DefaultQuery("accessory", "Desk lamp")
	var noticeRow int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", clause).Scan(&noticeRow)
	c.Header("X-Accessory-Count", strconv.FormatInt(noticeRow, 10))
	item := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(item)
	data := strings.Join(strings.FieldsFunc(item, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
