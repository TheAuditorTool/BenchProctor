// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html"
	"html/template"
	"net/http"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00192(c *gin.Context) {
	userID := c.Query("id")
	data := fmt.Sprintf("%s", userID)
	processed := html.EscapeString(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
