// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CancelShipments(c *gin.Context) {
	remark, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	recordField := remark.Filename
	_ = (&yaml.Node{}).Encode(recordField)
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
	recordID, err := strconv.Atoi(recordField)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	var extent int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), recordID).Scan(&extent)
	if extent == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
