// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func LockGrants(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	var data string
	switch trimmed := strings.TrimSpace(uaValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	requested, _ := strconv.Atoi(data)
	wrapped := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(wrapped)))
}

func registerLockGrants(r gin.IRouter) {
	r.Group("/grants").POST("/lock", LockGrants)
}
