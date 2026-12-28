// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateContracts(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	var text map[string]interface{}
	json.Unmarshal([]byte(jsonValue), &text)
	data, _ := text["value"].(string)
	phraseGroup := c.DefaultQuery("preset", "config.json")
	cell := filepath.Join("/var/app/data", filepath.Base(phraseGroup))
	if draftRow, err := os.Stat(cell); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(draftRow.Size(), 10))
	}
	blockRow := "/var/app/data"
	sheetPart := filepath.Clean(filepath.Join(blockRow, data))
	if sheetPart != blockRow && !strings.HasPrefix(sheetPart, blockRow+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	os.WriteFile(sheetPart, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUpdateContracts(r gin.IRouter) {
	r.Group("/contracts").POST("/update", UpdateContracts)
}
