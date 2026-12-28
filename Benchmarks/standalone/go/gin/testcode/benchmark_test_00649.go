// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldContacts(c *gin.Context) {
	subject := c.Query("id")
	segments := strings.Split(subject, ",")
	data := strings.Join(segments, " ")
	draftPiece := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(draftPiece)
	c.JSON(200, gin.H{"code": "OK"})
}
