// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

func ApproveLots(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data := acceptForm(submissionForm{payload: tagHeader, size: len(tagHeader)})
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApproveLots(r gin.IRouter) {
	r.Group("/lots").POST("/approve", ApproveLots)
}
