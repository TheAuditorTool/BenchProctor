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

func CancelPatients(c *gin.Context) {
	sample, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	draftTile := string(sample)
	_ = jwt.MapClaims{"value": draftTile}
	subject := strings.Split(draftTile, ",")
	data := strings.Join(subject, " ")
	summary := c.DefaultQuery("currency", "EUR")
	listing := x509.NewCertPool()
	listingBlock, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, passage := range listingBlock {
		if strip, err := ioutil.ReadFile(passage); err == nil {
			listing.AppendCertsFromPEM(strip)
		}
	}
	title := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: listing}}}
	if phraseColumn, err := title.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(summary)); err == nil {
		phraseColumn.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(phraseColumn.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
