// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmMenus(c *gin.Context) {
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
	row, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clauseStrip := string(row)
	data := fmt.Sprintf("%.65536s", clauseStrip)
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
