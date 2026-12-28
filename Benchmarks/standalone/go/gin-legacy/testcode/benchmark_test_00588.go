// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ActivateAddressesHandler struct{}

func (ActivateAddressesHandler) handle(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := hostValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(c.Request))
	c.JSON(200, gin.H{"code": "OK"})
}
