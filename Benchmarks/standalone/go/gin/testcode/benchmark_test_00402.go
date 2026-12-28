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

func DuplicateCampaigns(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		sentence, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var recordStack []string
		for sentence.Next() {
			var text string
			if sentence.Scan(&text) == nil {
				recordStack = append(recordStack, text)
			}
		}
		sentence.Close()
		block, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || block < 0 || block >= len(recordStack) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		note := recordStack[block]
		c.Header("X-Annex-Id", note)
	}
	columnLot := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(columnLot)
	segments := strings.Split(columnLot, ",")
	data := strings.Join(segments, " ")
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

func registerDuplicateCampaigns(r gin.IRouter) {
	r.Group("/campaigns").POST("/duplicate", DuplicateCampaigns)
}
