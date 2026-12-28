// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TallyDeliveries(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	var data string
	if jsonValue != "" {
		data = jsonValue
	}
	subject := c.DefaultQuery("channel", "retail")
	elementRow := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !elementRow.MatchString(subject) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", subject)
	remark := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !remark[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	extentStack := "/var/app/data/" + data
	content, err := os.ReadFile(extentStack)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
