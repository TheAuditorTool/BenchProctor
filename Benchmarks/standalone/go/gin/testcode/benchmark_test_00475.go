// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type LockQuotesHandler struct{}

func (LockQuotesHandler) handle(c *gin.Context) {
	if folder := c.GetHeader("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		c.Header("X-Folder-Name", folderLabel)
	}
	block, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memoPart := string(block)
	_, _ = bson.Marshal(bson.M{"value": memoPart})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(memoPart)[1]
	field, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var sentence []string
	for field.Next() {
		var noticeBlock string
		if field.Scan(&noticeBlock) == nil {
			sentence = append(sentence, noticeBlock)
		}
	}
	field.Close()
	passagePiece, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || passagePiece < 0 || passagePiece >= len(sentence) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	panelLine := sentence[passagePiece]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", panelLine).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
