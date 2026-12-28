// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type EstimateJobsHandler struct{}

func (EstimateJobsHandler) handle(c *gin.Context) {
	var chunk struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&chunk); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memoPanel := chunk.Payload
	_ = jwt.MapClaims{"value": memoPanel}
	var data string
	if len(memoPanel) > 0 {
		data = memoPanel
	} else {
		data = "default"
	}
	heading := c.DefaultQuery("theme", "classic")
	sample := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !sample.MatchString(heading) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", heading)
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
