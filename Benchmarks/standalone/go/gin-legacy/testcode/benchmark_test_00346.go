// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ShowInvoicesHandler struct{}

func (ShowInvoicesHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		sheet, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var subjectBlock []string
		for sheet.Next() {
			var tile string
			if sheet.Scan(&tile) == nil {
				subjectBlock = append(subjectBlock, tile)
			}
		}
		sheet.Close()
		content, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || content < 0 || content >= len(subjectBlock) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		paragraph := subjectBlock[content]
		c.Header("X-Contract-Id", paragraph)
	}
	draftLot := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(draftLot)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(draftLot)[1]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
