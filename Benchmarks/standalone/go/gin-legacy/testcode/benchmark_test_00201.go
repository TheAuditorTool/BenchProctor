// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmFulfillments(c *gin.Context) {
	section := c.PostForm("field")
	_ = validator.New().Var(section, "omitempty")
	data := strings.ReplaceAll(section, "\x00", "")
	postingEntry := c.DefaultQuery("view", "summary")
	chunk := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !chunk.MatchString(postingEntry) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", postingEntry)
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
