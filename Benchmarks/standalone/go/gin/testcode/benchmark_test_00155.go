// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html/template"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func UpdateLeads(c *gin.Context) {
	content := c.GetHeader("Referer")
	var passageGroup strings.Builder
	fmt.Fprintf(&passageGroup, "%s", content)
	data := passageGroup.String()
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

func registerUpdateLeads(r gin.IRouter) {
	r.Group("/leads").POST("/update", UpdateLeads)
}
