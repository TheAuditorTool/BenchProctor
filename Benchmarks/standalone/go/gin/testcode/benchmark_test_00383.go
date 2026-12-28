// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type RestoreFacilitiesHandler struct{}

func (RestoreFacilitiesHandler) handle(c *gin.Context) {
	page := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(page)
	textUnit := context.WithValue(context.Background(), ctxKey("request_value"), page)
	data, _ := textUnit.Value(ctxKey("request_value")).(string)
	headingBlock := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !headingBlock.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
