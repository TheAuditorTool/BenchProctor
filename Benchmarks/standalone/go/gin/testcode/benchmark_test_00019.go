// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00019(c *gin.Context) {
	fieldValue := c.PostForm("field")
	segments := strings.Split(fieldValue, ",")
	data := strings.Join(segments, " ")
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}
