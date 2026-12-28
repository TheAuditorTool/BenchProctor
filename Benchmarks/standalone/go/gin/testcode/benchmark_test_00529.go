// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

type UpdateLeadsHandler struct{}

func (UpdateLeadsHandler) handle(c *gin.Context) {
	note := c.Query("id")
	segments := strings.Split(note, ",")
	data := strings.Join(segments, " ")
	tileGroup := filepath.Clean(data)
	os.Remove("/var/app/data/" + tileGroup)
	c.JSON(200, gin.H{"code": "OK"})
}
