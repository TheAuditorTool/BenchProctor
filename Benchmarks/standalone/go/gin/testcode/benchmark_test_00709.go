// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PinBalances(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	note := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(note, r) {
			return -1
		}
		return r
	}, uaValue)
	titleRow := c.DefaultQuery("view", "summary")
	tile := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !tile.MatchString(titleRow) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(titleRow) + ">; rel=\"self\"")
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}
