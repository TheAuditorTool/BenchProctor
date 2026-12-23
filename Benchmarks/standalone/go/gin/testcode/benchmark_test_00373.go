// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferDispatches(c *gin.Context) {
	listing := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": listing})
	data := strings.ReplaceAll(listing, "\x00", "")
	segmentGroup := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + segmentGroup); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
