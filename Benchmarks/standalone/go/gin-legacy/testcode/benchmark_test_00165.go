// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func EstimateClinics(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_ = (&yaml.Node{}).Encode(uploadName)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), uploadName)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	requested, _ := strconv.Atoi(data)
	wrapped := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(wrapped)))
}

func registerEstimateClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/estimate", EstimateClinics)
}
