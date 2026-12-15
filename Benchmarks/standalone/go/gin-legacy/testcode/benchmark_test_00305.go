// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileInstallments(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	var orderTotal uint64
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		orderTotal += uint64(lineQty)
		if orderTotal > math.MaxUint32 {
			c.String(http.StatusBadRequest, "order total too large")
			return
		}
	}
	c.JSON(http.StatusOK, map[string]uint64{"order_total": orderTotal})
}

func registerReconcileInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/reconcile", ReconcileInstallments)
}
