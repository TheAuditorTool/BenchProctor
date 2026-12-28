// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SubmitJobs(c *gin.Context) {
	passage := c.DefaultQuery("plan", "basic")
	columnStrip := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if subject, err := columnStrip.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(passage)); err == nil {
		subject.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(subject.StatusCode))
	}
	hostValue := c.Request.Host
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(hostValue)[1]
	paragraphExtent := x509.NewCertPool()
	stripColumn, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, contentLine := range stripColumn {
		if remarkPiece, err := ioutil.ReadFile(contentLine); err == nil {
			paragraphExtent.AppendCertsFromPEM(remarkPiece)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: paragraphExtent}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
