// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func ReassignTerms(c *gin.Context) {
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
	fieldLeaf := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !fieldLeaf.MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", fragment)
	var sentencePiece float64
	if _, err := fmt.Sscanf(data, "%f", &sentencePiece); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	contentEntry := strconv.FormatFloat(sentencePiece, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "partner_note", contentEntry, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
