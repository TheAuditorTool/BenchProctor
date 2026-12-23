// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

type SettleMilestonesHandler struct{}

func (SettleMilestonesHandler) handle(c *gin.Context) {
	fragment := c.Request.Header.Values("X-Tag")
	var excerptCard string
	if len(fragment) > 0 {
		excerptCard = fragment[0]
	}
	data := strings.Join(strings.FieldsFunc(excerptCard, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	piece := filepath.Clean(data)
	os.Remove("/var/app/data/" + piece)
	c.JSON(200, gin.H{"code": "OK"})
}
