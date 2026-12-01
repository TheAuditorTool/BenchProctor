// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00067(c *gin.Context) {
	userID := c.Query("id")
	data, _ := url.QueryUnescape(userID)
	c.Set("data", data)
}
