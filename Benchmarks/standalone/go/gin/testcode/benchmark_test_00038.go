// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RescheduleReceipts(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		text, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var noteItem []string
		for text.Next() {
			var listing string
			if text.Scan(&listing) == nil {
				noteItem = append(noteItem, listing)
			}
		}
		text.Close()
		block, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || block < 0 || block >= len(noteItem) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		noteStrip := noteItem[block]
		c.Header("X-Annex-Id", noteStrip)
	}
	noticeUnit := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(noticeUnit)
	segments := strings.Split(noticeUnit, ",")
	data := strings.Join(segments, " ")
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
