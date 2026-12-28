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

type SummarizeListingsHandler struct{}

func (SummarizeListingsHandler) handle(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		block, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var recordLot []string
		for block.Next() {
			var remark string
			if block.Scan(&remark) == nil {
				recordLot = append(recordLot, remark)
			}
		}
		block.Close()
		note, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || note < 0 || note >= len(recordLot) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		field := recordLot[note]
		c.Header("X-Annex-Id", field)
	}
	passageLine := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(passageLine)
	data, _ := url.QueryUnescape(passageLine)
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var text int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), data).Scan(&text)
	if text == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
