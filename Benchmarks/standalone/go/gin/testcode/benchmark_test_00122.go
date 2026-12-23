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

func ArchiveKits(c *gin.Context) {
	remark := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(remark)
	summaryPanel := strings.Split(remark, ",")
	data := strings.Join(summaryPanel, " ")
	field, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var fragment []string
	for field.Next() {
		var row string
		if field.Scan(&row) == nil {
			fragment = append(fragment, row)
		}
	}
	field.Close()
	segmentGroup, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || segmentGroup < 0 || segmentGroup >= len(fragment) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	strip := fragment[segmentGroup]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(strip)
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
