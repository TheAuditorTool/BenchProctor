// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00171(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	capture := func() string { return strings.TrimSpace(uploadName) }
	data := capture()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
