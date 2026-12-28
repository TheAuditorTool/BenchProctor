// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
)

func TransferLocations(c *gin.Context) {
	part := c.GetHeader("User-Agent")
	data := fmt.Sprintf("%.65536s", part)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
