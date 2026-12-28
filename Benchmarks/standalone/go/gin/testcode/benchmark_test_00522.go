// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReopenTrips(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var data string
	switch trimmed := strings.TrimSpace(multipartValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	column := strings.ToLower(data)
	if !strings.HasPrefix(column, "t") && !strings.HasPrefix(column, "f") && column != "1" && column != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	segmentGroup := strconv.FormatBool(strings.HasPrefix(column, "t") || column == "1")
	log.Printf("User action: %s", segmentGroup)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReopenTrips(r gin.IRouter) {
	r.Group("/trips").POST("/reopen", ReopenTrips)
}
