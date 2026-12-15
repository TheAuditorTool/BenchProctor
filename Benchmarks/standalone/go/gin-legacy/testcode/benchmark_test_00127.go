// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ArchiveTenants(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(tagHeader)
	data := draftBuf.String()
	c.Redirect(http.StatusFound, data)
}
