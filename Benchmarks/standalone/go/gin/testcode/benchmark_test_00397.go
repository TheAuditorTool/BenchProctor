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

func PinSubscriptions(c *gin.Context) {
	slot := c.GetHeader("User-Agent")
	data := strings.Join(strings.FieldsFunc(slot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	paragraphPart := x509.NewCertPool()
	paragraph, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, sheet := range paragraph {
		if detail, err := os.ReadFile(sheet); err == nil {
			paragraphPart.AppendCertsFromPEM(detail)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: paragraphPart}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerPinSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/pin", PinSubscriptions)
}
