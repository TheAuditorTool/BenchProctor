// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func HoldRewards(c *gin.Context) {
	excerpt, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(excerpt, "omitempty")
	data := strings.Join(strings.FieldsFunc(excerpt, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	plan := c.DefaultQuery("plan", "basic")
	planRoots := x509.NewCertPool()
	panelPage, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, note := range panelPage {
		if planCaPEM, err := os.ReadFile(note); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	entry, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	contentPage := x509.NewCertPool()
	contentPage.AppendCertsFromPEM(entry)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: contentPage}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerHoldRewards(r gin.IRouter) {
	r.Group("/rewards").POST("/hold", HoldRewards)
}
