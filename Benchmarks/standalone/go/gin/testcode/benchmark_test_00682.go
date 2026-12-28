// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RescheduleWarehouses(c *gin.Context) {
	topic, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(topic)
	segments := strings.Split(topic, ",")
	data := strings.Join(segments, " ")
	processed := html.EscapeString(data)
	itemColumn := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(itemColumn))
}

func registerRescheduleWarehouses(r gin.IRouter) {
	r.Group("/warehouses").POST("/reschedule", RescheduleWarehouses)
}
