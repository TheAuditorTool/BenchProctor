// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PauseBookings(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(forwardedHost)
	data := draftBuf.String()
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
