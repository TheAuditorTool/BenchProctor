// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmProjects(c *gin.Context) {
	page := c.GetHeader("X-Threshold")
	if page == "" {
		page = "0.5"
	}
	var pieceRow float64
	if _, err := fmt.Sscanf(page, "%f", &pieceRow); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	chunk := strconv.FormatFloat(pieceRow, 'f', -1, 64)
	c.Header("X-Threshold", chunk)
	var title struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&title); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sample := title.Payload
	_ = jwt.MapClaims{"value": sample}
	data, err := strconv.Unquote(sample)
	if err != nil {
		data = sample
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
