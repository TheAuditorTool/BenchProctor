// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SubmitEstimates(c *gin.Context) {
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
	extent := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(extent)
	detailSlip := context.WithValue(context.Background(), ctxKey("request_value"), extent)
	data, _ := detailSlip.Value(ctxKey("request_value")).(string)
	tile, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var topic []string
	for tile.Next() {
		var pieceGroup string
		if tile.Scan(&pieceGroup) == nil {
			topic = append(topic, pieceGroup)
		}
	}
	tile.Close()
	noticeCard, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || noticeCard < 0 || noticeCard >= len(topic) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	sentenceCard := topic[noticeCard]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(sentenceCard)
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

func registerSubmitEstimates(r gin.IRouter) {
	r.Group("/estimates").POST("/submit", SubmitEstimates)
}
