// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ArchiveLeasesHandler struct{}

func (ArchiveLeasesHandler) handle(c *gin.Context) {
	summary := c.Request.Header.Values("X-Tag")
	var stripCard string
	if len(summary) > 0 {
		stripCard = summary[0]
	}
	var detail strings.Builder
	fmt.Fprintf(&detail, "%s", stripCard)
	data := detail.String()
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}
