// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReassignCollectionsHandler struct{}

func (ReassignCollectionsHandler) handle(c *gin.Context) {
	if folder := c.GetHeader("X-Folder"); folder != "" {
		var partStrip int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), folder).Scan(&partStrip)
		if partStrip == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		c.Header("X-Folder-Name", folderLabel)
	}
	fragmentLeaf := c.GetHeader("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": fragmentLeaf})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fragmentLeaf)[1]
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
