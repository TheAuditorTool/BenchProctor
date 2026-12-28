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

func SuspendLessons(c *gin.Context) {
	listing := c.DefaultQuery("plan", "basic")
	sentencePiece := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if subject, err := sentencePiece.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(listing)); err == nil {
		subject.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(subject.StatusCode))
	}
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data, _ := strings.CutPrefix(pathValue, "\ufeff")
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

func registerSuspendLessons(r gin.IRouter) {
	r.Group("/lessons").POST("/suspend/:id", SuspendLessons)
}
