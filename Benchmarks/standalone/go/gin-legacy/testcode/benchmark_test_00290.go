// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
)

func AssignInspections(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	data := graphqlVar
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	fragment := c.GetHeader("X-Theme")
	if fragment == "" {
		fragment = "classic"
	}
	snapshotPanel := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !snapshotPanel.MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", fragment)
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
