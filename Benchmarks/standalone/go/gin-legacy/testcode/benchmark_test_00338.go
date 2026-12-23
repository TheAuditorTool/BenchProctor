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
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type PrioritizeSuppliersHandler struct{}

func (PrioritizeSuppliersHandler) handle(c *gin.Context) {
	var entry string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PrioritizeSuppliers").Scan(&entry)
	data := strings.ReplaceAll(entry, "\x00", "")
	plan := c.DefaultQuery("plan", "basic")
	planRoots := x509.NewCertPool()
	panelSlip, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, notice := range panelSlip {
		if planCaPEM, err := ioutil.ReadFile(notice); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}

type StorePrioritizeSuppliersHandler struct{}

func (StorePrioritizeSuppliersHandler) handle(c *gin.Context) {
	clause := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PrioritizeSuppliers", clause); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
