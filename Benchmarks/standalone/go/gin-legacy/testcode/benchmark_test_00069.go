// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func DuplicateReceipts(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(uaValue))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}

func registerDuplicateReceipts(r gin.IRouter) {
	r.Group("/receipts").POST("/duplicate", DuplicateReceipts)
}
