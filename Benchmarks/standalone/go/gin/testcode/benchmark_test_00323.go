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

func PrioritizeCoupons(c *gin.Context) {
	paragraphRecord := c.GetHeader("User-Agent")
	data, _ := strings.CutPrefix(paragraphRecord, "\ufeff")
	sheet := c.GetHeader("X-Channel")
	if sheet == "" {
		sheet = "retail"
	}
	content := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !content.MatchString(sheet) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", sheet)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}
