// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func HoldDiscounts(c *gin.Context) {
	caption := c.DefaultQuery("locale", "en_US")
	headingLeaf := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !headingLeaf.MatchString(caption) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(caption) + ">; rel=\"self\"")
	sample, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cell := string(sample)
	_ = validator.New().Var(cell, "omitempty")
	data := strings.TrimFunc(cell, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
