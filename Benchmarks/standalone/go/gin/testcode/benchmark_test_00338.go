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
	"github.com/go-playground/validator/v10"
)

func UpdateBadges(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	data := strings.Join(strings.FieldsFunc(basicUser, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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

func registerUpdateBadges(r gin.IRouter) {
	r.Group("/badges").POST("/update", UpdateBadges)
}
