// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ListTicketsHandler struct{}

func (ListTicketsHandler) handle(c *gin.Context) {
	text := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(text)
	var panelRow strings.Builder
	fmt.Fprintf(&panelRow, "%s", text)
	data := panelRow.String()
	note := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !note[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cell := "/var/app/data/" + data
	os.WriteFile(cell, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
