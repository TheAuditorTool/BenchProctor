// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00003(c *gin.Context) {
	pathValue := c.Param("id")
	capture := func() string { return strings.TrimSpace(pathValue) }
	data := capture()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
