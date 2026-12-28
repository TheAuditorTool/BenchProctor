// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferBadges(c *gin.Context) {
	cell := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": cell})
	data, _ := url.QueryUnescape(cell)
	noteField := filepath.Clean(data)
	content, err := os.ReadFile("/var/app/data/" + noteField)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
