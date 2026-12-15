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
	"gopkg.in/yaml.v3"
)

func PrioritizeProducts(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	var data string
	switch trimmed := strings.TrimSpace(headerValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	roots := x509.NewCertPool()
	caFiles, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, caFile := range caFiles {
		if caPEM, readErr := os.ReadFile(caFile); readErr == nil {
			roots.AppendCertsFromPEM(caPEM)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: roots}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerPrioritizeProducts(r gin.IRouter) {
	r.Group("/products").POST("/prioritize", PrioritizeProducts)
}
