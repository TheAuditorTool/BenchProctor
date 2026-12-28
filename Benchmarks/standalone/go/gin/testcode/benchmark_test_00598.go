// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ApproveCustomers(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": headerValue})
	data := fmt.Sprintf("%.65536s", headerValue)
	section := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := section.Get(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerApproveCustomers(r gin.IRouter) {
	r.Group("/customers").POST("/approve", ApproveCustomers)
}
