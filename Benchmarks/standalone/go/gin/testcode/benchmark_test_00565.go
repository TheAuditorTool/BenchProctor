// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func PriceAssets(c *gin.Context) {
	subject := c.GetHeader("User-Agent")
	data, _ := strings.CutPrefix(subject, "\ufeff")
	partSheet := c.GetHeader("X-Channel")
	if partSheet == "" {
		partSheet = "retail"
	}
	block := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !block.MatchString(partSheet) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", partSheet)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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
