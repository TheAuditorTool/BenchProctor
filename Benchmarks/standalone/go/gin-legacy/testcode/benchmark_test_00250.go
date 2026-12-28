// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PlanTrainings(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := fmt.Sprintf("%.65536s", pathValue)
	slotSheet, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subjectPage := x509.NewCertPool()
	subjectPage.AppendCertsFromPEM(slotSheet)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: subjectPage}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerPlanTrainings(r gin.IRouter) {
	r.Group("/trainings").POST("/plan/:id", PlanTrainings)
}
