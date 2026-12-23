// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type BatchGuestsHandler struct{}

func (BatchGuestsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	draft := reqBody.Payload
	_ = validator.New().Var(draft, "omitempty")
	data := acceptForm(submissionForm{payload: draft, size: len(draft)})
	fragmentLine := x509.NewCertPool()
	entry, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, clause := range entry {
		if topic, err := ioutil.ReadFile(clause); err == nil {
			fragmentLine.AppendCertsFromPEM(topic)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: fragmentLine}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
