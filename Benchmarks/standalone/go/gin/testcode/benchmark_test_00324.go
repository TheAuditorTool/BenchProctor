// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DuplicateForecasts(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	panelGroup := reqBody.Item.Value
	_ = validator.New().Var(panelGroup, "omitempty")
	data := strings.Join(strings.FieldsFunc(panelGroup, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	clauseItem := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !clauseItem.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerDuplicateForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/duplicate", DuplicateForecasts)
}
