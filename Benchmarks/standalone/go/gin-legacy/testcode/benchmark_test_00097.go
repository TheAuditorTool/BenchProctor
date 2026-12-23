// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReassignProductsHandler struct{}

func (ReassignProductsHandler) handle(c *gin.Context) {
	phrase := c.Request.Header.Values("X-Tag")
	var pageLine string
	if len(phrase) > 0 {
		pageLine = phrase[0]
	}
	_ = (&yaml.Node{}).Encode(pageLine)
	data := strings.TrimFunc(pageLine, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	plan := c.DefaultQuery("plan", "basic")
	planCaPEM, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	planRoots := x509.NewCertPool()
	planRoots.AppendCertsFromPEM(planCaPEM)
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
