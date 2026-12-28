// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SuspendPickups(c *gin.Context) {
	passage := c.GetHeader("Authorization")
	_ = validator.New().Var(passage, "omitempty")
	contentGroup, _ := hex.DecodeString(passage)
	data := string(contentGroup)
	listing := x509.NewCertPool()
	sampleStrip, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, partUnit := range sampleStrip {
		if outlineRecord, err := ioutil.ReadFile(partUnit); err == nil {
			listing.AppendCertsFromPEM(outlineRecord)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: listing}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
