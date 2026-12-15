// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"

	"github.com/gin-gonic/gin"
)

func DuplicateClinics(c *gin.Context) {
	pathValue := c.Param("id")
	data, _ := url.QueryUnescape(pathValue)
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
