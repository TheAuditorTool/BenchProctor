// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileEstimates(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_ = (&yaml.Node{}).Encode(uploadName)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), uploadName)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReconcileEstimates(r gin.IRouter) {
	r.Group("/estimates").POST("/reconcile", ReconcileEstimates)
}
