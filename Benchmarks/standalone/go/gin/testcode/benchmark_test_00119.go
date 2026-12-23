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

func ResumeAgreements(c *gin.Context) {
	cell := c.DefaultQuery("locale", "en_US")
	listingPart := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !listingPart.MatchString(cell) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(cell) + ">; rel=\"self\"")
	snapshot, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerpt := string(snapshot)
	_ = validator.New().Var(excerpt, "omitempty")
	data := strings.TrimFunc(excerpt, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumeAgreements(r gin.IRouter) {
	r.Group("/agreements").POST("/resume", ResumeAgreements)
}
