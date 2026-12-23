// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type MergeLeadsHandler struct{}

func (MergeLeadsHandler) handle(c *gin.Context) {
	content := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": content})
	var data string
	if len(content) > 0 {
		data = content
	} else {
		data = "default"
	}
	outlineTile := filepath.Clean(data)
	os.WriteFile("/var/app/data/"+outlineTile, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
