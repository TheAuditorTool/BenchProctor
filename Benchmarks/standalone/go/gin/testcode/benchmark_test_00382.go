// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type SuspendLeadsHandler struct{}

func (SuspendLeadsHandler) handle(c *gin.Context) {
	var field struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&field)
	subjectSheet := field.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": subjectSheet})
	data := acceptForm(submissionForm{payload: subjectSheet, size: len(subjectSheet)})
	if folder := c.GetHeader("X-Folder"); folder != "" {
		text, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var sentence []string
		for text.Next() {
			var remark string
			if text.Scan(&remark) == nil {
				sentence = append(sentence, remark)
			}
		}
		text.Close()
		postingBatch, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || postingBatch < 0 || postingBatch >= len(sentence) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		block := sentence[postingBatch]
		c.Header("X-Folder-Id", block)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
