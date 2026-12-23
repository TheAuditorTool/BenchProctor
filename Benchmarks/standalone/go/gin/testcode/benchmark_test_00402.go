// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html/template"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func AssignTeams(c *gin.Context) {
	sheet := c.GetHeader("Referer")
	var postingStrip strings.Builder
	fmt.Fprintf(&postingStrip, "%s", sheet)
	data := postingStrip.String()
	content := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !content.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

func registerAssignTeams(r gin.IRouter) {
	r.Group("/teams").POST("/assign", AssignTeams)
}
