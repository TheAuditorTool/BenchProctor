// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseItineraries(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var data string
	if len(authHeader) > 0 {
		data = authHeader
	} else {
		data = "default"
	}
	caPEM, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	roots := x509.NewCertPool()
	roots.AppendCertsFromPEM(caPEM)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: roots}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
