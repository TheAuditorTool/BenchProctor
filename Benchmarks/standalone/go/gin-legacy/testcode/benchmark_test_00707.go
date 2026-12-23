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

func TallyProducts(c *gin.Context) {
	draft, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(draft, "omitempty")
	var data string
	if len(draft) > 0 {
		data = draft
	} else {
		data = "default"
	}
	columnPart, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	clause := x509.NewCertPool()
	clause.AppendCertsFromPEM(columnPart)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: clause}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerTallyProducts(r gin.IRouter) {
	r.Group("/products").POST("/tally", TallyProducts)
}
