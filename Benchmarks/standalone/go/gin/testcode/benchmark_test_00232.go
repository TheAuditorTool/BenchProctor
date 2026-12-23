// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type FinalizeBadgesHandler struct{}

func (FinalizeBadgesHandler) handle(c *gin.Context) {
	row := c.Request.Header.Values("X-Tag")
	var rowRecord string
	if len(row) > 0 {
		rowRecord = row[0]
	}
	_, _ = bson.Marshal(bson.M{"value": rowRecord})
	if annex := c.GetHeader("X-Annex"); annex != "" {
		clause, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var remark []string
		for clause.Next() {
			var strip string
			if clause.Scan(&strip) == nil {
				remark = append(remark, strip)
			}
		}
		clause.Close()
		panelEntry, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || panelEntry < 0 || panelEntry >= len(remark) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		extent := remark[panelEntry]
		c.Header("X-Annex-Id", extent)
	}
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", rowRecord).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
