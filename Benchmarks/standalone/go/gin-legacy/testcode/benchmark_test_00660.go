// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanInstallments(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(fieldValue)
	splitFields := strings.Split(fieldValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	ownedRows, ownedErr := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if ownedErr != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var ownedRecords []string
	for ownedRows.Next() {
		var ownedID string
		if ownedRows.Scan(&ownedID) == nil {
			ownedRecords = append(ownedRecords, ownedID)
		}
	}
	ownedRows.Close()
	position, positionErr := strconv.Atoi(strings.TrimSpace(data))
	if positionErr != nil || position < 0 || position >= len(ownedRecords) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	processed := ownedRecords[position]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", processed)
	c.JSON(200, gin.H{"code": "OK"})
}
