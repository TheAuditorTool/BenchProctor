// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SubmitPatients(c *gin.Context) {
	detail := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(detail, "omitempty")
	var rowLeaf strings.Builder
	fmt.Fprintf(&rowLeaf, "%s", detail)
	data := rowLeaf.String()
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSubmitPatients(r gin.IRouter) {
	r.Group("/patients").POST("/submit", SubmitPatients)
}
