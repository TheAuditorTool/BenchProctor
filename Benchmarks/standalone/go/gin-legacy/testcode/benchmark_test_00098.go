// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldBenefits(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	data := strings.ReplaceAll(nestedValue, "\x00", "")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerHoldBenefits(r gin.IRouter) {
	r.Group("/benefits").POST("/hold", HoldBenefits)
}
