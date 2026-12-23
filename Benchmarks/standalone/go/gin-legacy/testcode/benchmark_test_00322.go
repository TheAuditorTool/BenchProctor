// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/microcosm-cc/bluemonday"
)

func ReconcilePayments(c *gin.Context) {
	userID := c.Query("id")
	_ = jwt.MapClaims{"value": userID}
	var remark []string
	for _, summaryGroup := range strings.Split(userID, ",") {
		if summaryGroup != "" {
			remark = append(remark, summaryGroup)
		}
	}
	data := strings.Join(remark, ",")
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
