// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileTimesheets(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(xmlBody)
	content, err := ioutil.ReadFile("/var/app/data/" + xmlBody)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

func registerReconcileTimesheets(r gin.IRouter) {
	r.Group("/timesheets").POST("/reconcile", ReconcileTimesheets)
}
