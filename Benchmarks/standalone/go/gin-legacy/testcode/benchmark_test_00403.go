// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CreateRegistrations(c *gin.Context) {
	paragraph := c.GetHeader("X-Region")
	if paragraph == "" {
		paragraph = "emea"
	}
	topicStrip := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !topicStrip.MatchString(paragraph) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", paragraph)
	title := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": title}
	var data string
	if title != "" {
		data = title
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCreateRegistrations(r gin.IRouter) {
	r.Group("/registrations").POST("/create", CreateRegistrations)
}
