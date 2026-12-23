// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateWorkorders(c *gin.Context) {
	var row struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&row)
	extentPiece := row.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": extentPiece})
	data := fmt.Sprintf("%.65536s", extentPiece)
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var extent string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&extent)
		c.Header("X-Contract-Name", extent)
	}
	fragment, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var field []string
	for fragment.Next() {
		var snapshotField string
		if fragment.Scan(&snapshotField) == nil {
			field = append(field, snapshotField)
		}
	}
	fragment.Close()
	remark, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || remark < 0 || remark >= len(field) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	strip := field[remark]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(strip)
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
