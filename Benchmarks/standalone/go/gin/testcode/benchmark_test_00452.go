// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReconcileSeasonsHandler struct{}

func (ReconcileSeasonsHandler) handle(c *gin.Context) {
	if folder := c.GetHeader("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		c.Header("X-Folder-Name", folderLabel)
	}
	listing, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	elementGroup := string(listing)
	_, _ = bson.Marshal(bson.M{"value": elementGroup})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(elementGroup)[1]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
