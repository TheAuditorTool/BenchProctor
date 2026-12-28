// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendFulfillments(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		block, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var phraseRow []string
		for block.Next() {
			var remark string
			if block.Scan(&remark) == nil {
				phraseRow = append(phraseRow, remark)
			}
		}
		block.Close()
		sentence, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || sentence < 0 || sentence >= len(phraseRow) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		field := phraseRow[sentence]
		c.Header("X-Annex-Id", field)
	}
	cardLeaf := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(cardLeaf)
	data, _ := url.QueryUnescape(cardLeaf)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerExtendFulfillments(r gin.IRouter) {
	r.Group("/fulfillments").POST("/extend", ExtendFulfillments)
}
