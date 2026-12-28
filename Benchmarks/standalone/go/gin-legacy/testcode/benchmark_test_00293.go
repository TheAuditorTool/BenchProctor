// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RescheduleReviews(c *gin.Context) {
	subject, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(subject, "omitempty")
	var segmentLot []string
	for _, summary := range strings.Split(subject, ",") {
		if summary != "" {
			segmentLot = append(segmentLot, summary)
		}
	}
	data := strings.Join(segmentLot, ",")
	strip := x509.NewCertPool()
	sampleRecord, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, captionPiece := range sampleRecord {
		if sectionStrip, err := ioutil.ReadFile(captionPiece); err == nil {
			strip.AppendCertsFromPEM(sectionStrip)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: strip})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}

func registerRescheduleReviews(r gin.IRouter) {
	r.Group("/reviews").POST("/reschedule", RescheduleReviews)
}
