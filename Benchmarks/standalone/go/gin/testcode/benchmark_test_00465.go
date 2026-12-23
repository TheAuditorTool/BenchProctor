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
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmAccounts(c *gin.Context) {
	sheet := c.GetHeader("X-Forwarded-Host")
	tidyBatch := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidyBatch, sheet)
	remarkUnit := x509.NewCertPool()
	column, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, slot := range column {
		if detail, err := os.ReadFile(slot); err == nil {
			remarkUnit.AppendCertsFromPEM(detail)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: remarkUnit}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
