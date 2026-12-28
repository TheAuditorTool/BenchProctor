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

func PinOrders(c *gin.Context) {
	var field struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&field)
	tilePage := field.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": tilePage})
	data := acceptForm(submissionForm{payload: tilePage, size: len(tilePage)})
	if folder := c.GetHeader("X-Folder"); folder != "" {
		note, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var block []string
		for note.Next() {
			var quoteLot string
			if note.Scan(&quoteLot) == nil {
				block = append(block, quoteLot)
			}
		}
		note.Close()
		headingPage, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || headingPage < 0 || headingPage >= len(block) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		pageBatch := block[headingPage]
		c.Header("X-Folder-Id", pageBatch)
	}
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
