// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00279(c *gin.Context) {
	userID := c.Query("id")
	var data string
	for _, token := range strings.Split(userID, ",") {
		data = token
	}
	c.Redirect(http.StatusFound, data)
}
