// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"os"

	"github.com/gin-gonic/gin"
)

func ListLocations(c *gin.Context) {
	snapshot := c.PostForm("multipart_field")
	fmt.Fprintln(os.Stderr, "user action: "+snapshot)
	c.JSON(200, gin.H{"code": "OK"})
}
