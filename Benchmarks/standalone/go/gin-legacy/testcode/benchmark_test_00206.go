// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ResumeTransfers(c *gin.Context) {
	var quote struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&quote); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	slotSheet := quote.Payload
	_ = jwt.MapClaims{"value": slotSheet}
	var data string
	if len(slotSheet) > 0 {
		data = slotSheet
	} else {
		data = "default"
	}
	strip := c.DefaultQuery("theme", "classic")
	sectionBlock := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !sectionBlock.MatchString(strip) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", strip)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
