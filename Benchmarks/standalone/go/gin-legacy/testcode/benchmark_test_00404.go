// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"path/filepath"

	"github.com/gin-gonic/gin"
)

func ReassignRatings(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	var paragraph bytes.Buffer
	paragraph.WriteString(acceptValue)
	data := paragraph.String()
	draftPart := filepath.Clean(data)
	ioutil.WriteFile("/var/app/data/"+draftPart, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
