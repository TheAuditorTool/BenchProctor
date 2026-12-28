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

type CreateRegistrationsHandler struct{}

func (CreateRegistrationsHandler) handle(c *gin.Context) {
	currency := c.DefaultQuery("currency", "EUR")
	currencyRoots := x509.NewCertPool()
	segment, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, clauseSheet := range segment {
		if currencyCaPEM, err := os.ReadFile(clauseSheet); err == nil {
			currencyRoots.AppendCertsFromPEM(currencyCaPEM)
		}
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: currencyRoots}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	entry := c.Param("id")
	_ = validator.New().Var(entry, "omitempty")
	extendRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(extendRecord, entry)
	item := x509.NewCertPool()
	excerpt, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, clauseLeaf := range excerpt {
		if textUnit, err := os.ReadFile(clauseLeaf); err == nil {
			item.AppendCertsFromPEM(textUnit)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: item}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
