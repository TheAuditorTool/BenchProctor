// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type TrackReceiptsHandler struct{}

func (TrackReceiptsHandler) handle(c *gin.Context) {
	plan := c.DefaultQuery("plan", "basic")
	planRoots := x509.NewCertPool()
	panel, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, extentSheet := range panel {
		if planCaPEM, err := ioutil.ReadFile(extentSheet); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	entry := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(entry)
	var data string
	switch clause := strings.TrimSpace(entry); {
	case clause == "":
		data = ""
	case len(clause) > 65536:
		data = clause[:65536]
	default:
		data = clause
	}
	topic := x509.NewCertPool()
	detailSlip, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, draft := range detailSlip {
		if phrase, err := ioutil.ReadFile(draft); err == nil {
			topic.AppendCertsFromPEM(phrase)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: topic}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
