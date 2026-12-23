// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldTeams(c *gin.Context) {
	sheet := c.DefaultQuery("country", "SE")
	subjectField := x509.NewCertPool()
	slot, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, column := range slot {
		if outline, err := os.ReadFile(column); err == nil {
			subjectField.AppendCertsFromPEM(outline)
		}
	}
	columnLot := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: subjectField}}}
	if paragraph, err := columnLot.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(sheet)); err == nil {
		paragraph.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(paragraph.StatusCode))
	}
	detail := c.Query("id")
	data := strings.Join(strings.FieldsFunc(detail, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}

func registerHoldTeams(r gin.IRouter) {
	r.Group("/teams").POST("/hold", HoldTeams)
}
