// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type DuplicatePayoutsHandler struct{}

func (DuplicatePayoutsHandler) handle(c *gin.Context) {
	row := c.GetHeader("X-Channel")
	if row == "" {
		row = "retail"
	}
	draftCard := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !draftCard.MatchString(row) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(row) + ">; rel=\"self\"")
	var remark string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:DuplicatePayouts").Scan(&remark)
	segments := strings.Split(remark, ",")
	data := strings.Join(segments, " ")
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

type StoreDuplicatePayoutsHandler struct{}

func (StoreDuplicatePayoutsHandler) handle(c *gin.Context) {
	passageEntry := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:DuplicatePayouts", passageEntry); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
