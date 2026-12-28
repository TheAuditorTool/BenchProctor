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
	"github.com/golang-jwt/jwt/v5"
)

func SubmitReservations(c *gin.Context) {
	subject, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptRow := string(subject)
	_ = jwt.MapClaims{"value": excerptRow}
	passage := strings.Split(excerptRow, ",")
	data := strings.Join(passage, " ")
	summary := c.DefaultQuery("currency", "EUR")
	title := x509.NewCertPool()
	paragraphBlock, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, passageSlip := range paragraphBlock {
		if partBlock, err := ioutil.ReadFile(passageSlip); err == nil {
			title.AppendCertsFromPEM(partBlock)
		}
	}
	sheetLeaf := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: title}}}
	if notePage, err := sheetLeaf.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(summary)); err == nil {
		notePage.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(notePage.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
