// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ShowDonations(c *gin.Context) {
	strip := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(strip)
	titleLot := context.WithValue(context.Background(), ctxKey("request_value"), strip)
	data, _ := titleLot.Value(ctxKey("request_value")).(string)
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

func registerShowDonations(r gin.IRouter) {
	r.Group("/donations").POST("/show", ShowDonations)
}
