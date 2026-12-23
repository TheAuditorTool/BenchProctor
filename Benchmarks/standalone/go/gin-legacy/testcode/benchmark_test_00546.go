// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func PinAddresses(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	text := reqBody.Item.Value
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(text)[1]
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
