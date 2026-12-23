// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReserveTasks(c *gin.Context) {
	slot := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": slot}
	data, _ := url.QueryUnescape(slot)
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerReserveTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/reserve", ReserveTasks)
}
