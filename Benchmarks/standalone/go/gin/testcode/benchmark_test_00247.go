// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ShowGrants(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		contractOwnedRows, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractOwnedRecords []string
		for contractOwnedRows.Next() {
			var contractOwnedID string
			if contractOwnedRows.Scan(&contractOwnedID) == nil {
				contractOwnedRecords = append(contractOwnedRecords, contractOwnedID)
			}
		}
		contractOwnedRows.Close()
		contractPosition, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || contractPosition < 0 || contractPosition >= len(contractOwnedRecords) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		contractProcessed := contractOwnedRecords[contractPosition]
		c.Header("X-Contract-Id", contractProcessed)
	}
	field := c.GetHeader("Referer")
	_ = validator.New().Var(field, "omitempty")
	data := field
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	entryItem, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var clause []string
	for entryItem.Next() {
		var remark string
		if entryItem.Scan(&remark) == nil {
			clause = append(clause, remark)
		}
	}
	entryItem.Close()
	extent, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || extent < 0 || extent >= len(clause) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cardExtent := clause[extent]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(cardExtent)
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
