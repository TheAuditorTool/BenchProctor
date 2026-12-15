// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html/template"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ArchivePayments(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	data := fmt.Sprintf("%.65536s", uaValue)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

func registerArchivePayments(r gin.IRouter) {
	r.Group("/payments").POST("/archive", ArchivePayments)
}
