// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	"regexp"
	texttemplate "text/template"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/yuin/goldmark"
)

func DetailTimesheets(c *gin.Context) {
	userID := c.Query("id")
	_ = jwt.MapClaims{"value": userID}
	signoff := c.GetHeader("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	var remark bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &remark); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	signoffProcessed := remark.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(userID) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, userID); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerDetailTimesheets(r gin.IRouter) {
	r.Group("/timesheets").POST("/detail", DetailTimesheets)
}
