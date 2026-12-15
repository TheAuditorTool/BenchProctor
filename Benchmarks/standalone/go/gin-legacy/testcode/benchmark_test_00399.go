// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RescheduleFleets(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(refererValue))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}

func registerRescheduleFleets(r gin.IRouter) {
	r.Group("/fleets").POST("/reschedule", RescheduleFleets)
}
