// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func LockDispatches(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := strings.Join(strings.FieldsFunc(forwardedHost, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	destinations := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	dialURL, dialErr := url.Parse(processed)
	if dialErr != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	conn, err := net.Dial("tcp", net.JoinHostPort(dialURL.Hostname(), "80"))
	if err == nil {
		defer conn.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerLockDispatches(r gin.IRouter) {
	r.Group("/dispatches").POST("/lock", LockDispatches)
}
