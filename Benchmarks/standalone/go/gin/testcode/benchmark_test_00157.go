// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PriceLessons(c *gin.Context) {
	note := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": note})
	data, _ := url.QueryUnescape(note)
	blockGroup := "/var/app/data"
	remark := filepath.Clean(filepath.Join(blockGroup, data))
	piecePanel, err := filepath.EvalSymlinks(remark)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if piecePanel != blockGroup && !strings.HasPrefix(piecePanel, blockGroup+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	content, err := os.ReadFile(piecePanel)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
