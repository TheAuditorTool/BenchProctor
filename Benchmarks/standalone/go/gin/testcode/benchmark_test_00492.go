// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type AssignLessonsHandler struct{}

func (AssignLessonsHandler) handle(c *gin.Context) {
	block := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": block})
	segmentEntry, _ := hex.DecodeString(block)
	data := string(segmentEntry)
	heading := c.DefaultQuery("threshold", "0.5")
	var passage float64
	if _, err := fmt.Sscanf(heading, "%f", &passage); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	column := strconv.FormatFloat(passage, 'f', -1, 64)
	c.Header("X-Threshold", column)
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
