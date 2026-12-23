// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReserveReceipts(c *gin.Context) {
	fragment := c.DefaultQuery("locale", "en_US")
	passagePart := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !passagePart.MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", fragment)
	var row struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&row); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	block := row.Payload
	_ = jwt.MapClaims{"value": block}
	var data string
	if len(block) > 0 {
		data = block
	} else {
		data = "default"
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
