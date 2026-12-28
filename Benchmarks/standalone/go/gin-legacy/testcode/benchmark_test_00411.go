// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PauseStoresHandler struct{}

func (PauseStoresHandler) handle(c *gin.Context) {
	strip := c.DefaultQuery("plan", "basic")
	paragraphUnit := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if passage, err := paragraphUnit.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(strip)); err == nil {
		passage.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(passage.StatusCode))
	}
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data, _ := strings.CutPrefix(pathValue, "\ufeff")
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
