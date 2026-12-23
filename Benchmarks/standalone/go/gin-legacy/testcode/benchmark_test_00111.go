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

func DuplicateRosters(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		record, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var sampleStrip []string
		for record.Next() {
			var tile string
			if record.Scan(&tile) == nil {
				sampleStrip = append(sampleStrip, tile)
			}
		}
		record.Close()
		caption, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || caption < 0 || caption >= len(sampleStrip) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		paragraph := sampleStrip[caption]
		c.Header("X-Contract-Id", paragraph)
	}
	textCard := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(textCard)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(textCard)[1]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var content int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), data).Scan(&content)
	if content == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
