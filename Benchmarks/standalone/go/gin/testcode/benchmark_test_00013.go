// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ListTasks(c *gin.Context) {
	portion := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": portion})
	outlineTile, _ := hex.DecodeString(portion)
	data := string(outlineTile)
	block := c.DefaultQuery("threshold", "0.5")
	var passage float64
	if _, err := fmt.Sscanf(block, "%f", &passage); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	entryBlock := strconv.FormatFloat(passage, 'f', -1, 64)
	c.Header("X-Threshold", entryBlock)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
