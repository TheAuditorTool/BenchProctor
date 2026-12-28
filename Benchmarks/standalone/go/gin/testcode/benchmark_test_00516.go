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

func FinalizeTimesheets(c *gin.Context) {
	paragraph := c.Request.Header.Values("X-Tag")
	var subjectExtent string
	if len(paragraph) > 0 {
		subjectExtent = paragraph[0]
	}
	_ = (&yaml.Node{}).Encode(subjectExtent)
	columnLot := strings.Split(subjectExtent, ",")
	for i, field := range columnLot {
		columnLot[i] = strings.TrimSpace(field)
	}
	data := strings.Join(columnLot, ",")
	remarkUnit := x509.NewCertPool()
	postingBlock, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, rowColumn := range postingBlock {
		if extentSlip, err := os.ReadFile(rowColumn); err == nil {
			remarkUnit.AppendCertsFromPEM(extentSlip)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: remarkUnit}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerFinalizeTimesheets(r gin.IRouter) {
	r.Group("/timesheets").POST("/finalize", FinalizeTimesheets)
}
