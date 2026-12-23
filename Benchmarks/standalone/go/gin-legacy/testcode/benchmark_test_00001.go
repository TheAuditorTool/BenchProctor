// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CancelReservations(c *gin.Context) {
	piece := c.DefaultQuery("locale", "en_US")
	summaryCard := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !summaryCard.MatchString(piece) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", piece)
	var row struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&row); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	text := row.Payload
	_ = jwt.MapClaims{"value": text}
	var data string
	if len(text) > 0 {
		data = text
	} else {
		data = "default"
	}
	notice := filepath.Join("/var/app/data", filepath.Base(data))
	ioutil.WriteFile(notice, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
