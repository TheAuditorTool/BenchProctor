// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PrioritizeKits(c *gin.Context) {
	var remark struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&remark)
	summaryLeaf := remark.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": summaryLeaf})
	data := fmt.Sprintf("%.65536s", summaryLeaf)
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var field string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&field)
		c.Header("X-Contract-Name", field)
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
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
