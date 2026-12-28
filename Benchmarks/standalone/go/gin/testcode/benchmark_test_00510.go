// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignDevices(c *gin.Context) {
	row, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(row)
	segments := strings.Split(row, ",")
	data := strings.Join(segments, " ")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<", "&lt;"), ">", "&gt;")
	captionEntry := `<input type="text" name="q" value="` + processed + `">`
	c.Data(200, "text/html", []byte(captionEntry))
}

func registerReassignDevices(r gin.IRouter) {
	r.Group("/devices").POST("/reassign", ReassignDevices)
}
