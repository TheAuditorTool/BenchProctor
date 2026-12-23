// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CancelDiscountsHandler struct{}

func (CancelDiscountsHandler) handle(c *gin.Context) {
	piece := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(piece)
	var data string
	if len(piece) > 0 {
		data = piece
	} else {
		data = "default"
	}
	panelColumn := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !panelColumn.MatchString(data) {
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
