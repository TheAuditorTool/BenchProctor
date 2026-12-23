// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ListContracts(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	tile := reqBody.Item.Value
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(tile)[1]
	blockColumn := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !blockColumn.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
