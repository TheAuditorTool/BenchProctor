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

type SummarizeBranchesHandler struct{}

func (SummarizeBranchesHandler) handle(c *gin.Context) {
	row := c.GetHeader("X-Channel")
	if row == "" {
		row = "retail"
	}
	clauseBlock := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !clauseBlock.MatchString(row) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(row) + ">; rel=\"self\"")
	var page string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SummarizeBranches").Scan(&page)
	segments := strings.Split(page, ",")
	data := strings.Join(segments, " ")
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

type StoreSummarizeBranchesHandler struct{}

func (StoreSummarizeBranchesHandler) handle(c *gin.Context) {
	quote := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SummarizeBranches", quote); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
