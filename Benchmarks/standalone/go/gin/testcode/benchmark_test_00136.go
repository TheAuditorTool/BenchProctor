// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileReviews(c *gin.Context) {
	clause := c.Request.Header.Values("X-Tag")
	var pagePanel string
	if len(clause) > 0 {
		pagePanel = clause[0]
	}
	_, _ = bson.Marshal(bson.M{"value": pagePanel})
	if annex := c.GetHeader("X-Annex"); annex != "" {
		strip, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var remark []string
		for strip.Next() {
			var field string
			if strip.Scan(&field) == nil {
				remark = append(remark, field)
			}
		}
		strip.Close()
		headingItem, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || headingItem < 0 || headingItem >= len(remark) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		fragment := remark[headingItem]
		c.Header("X-Annex-Id", fragment)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", pagePanel).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
