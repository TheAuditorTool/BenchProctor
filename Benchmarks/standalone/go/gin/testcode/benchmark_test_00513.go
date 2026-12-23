// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateInspections(c *gin.Context) {
	passage := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": passage})
	data := strings.ReplaceAll(passage, "\x00", "")
	segmentGroup := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !segmentGroup[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	heading := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, heading); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
