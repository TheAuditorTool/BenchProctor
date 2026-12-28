// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateVouchers(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	var remark map[string]interface{}
	json.Unmarshal([]byte(jsonValue), &remark)
	data, _ := remark["value"].(string)
	columnTile := c.DefaultQuery("preset", "config.json")
	page := filepath.Join("/var/app/data", filepath.Base(columnTile))
	if subject, err := os.Stat(page); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(subject.Size(), 10))
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
