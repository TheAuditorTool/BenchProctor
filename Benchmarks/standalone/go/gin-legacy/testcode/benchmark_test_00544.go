// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PauseGrants(c *gin.Context) {
	slot := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(slot)
	chunkExtent := strings.NewReplacer("\x00", "").Replace
	data := chunkExtent(slot)
	memo := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	snapshot, extent := memo[data]
	if !extent {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(snapshot) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
