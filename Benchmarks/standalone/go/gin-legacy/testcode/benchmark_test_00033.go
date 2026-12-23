// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func ApprovePackages(c *gin.Context) {
	listing := c.GetHeader("Authorization")
	_ = validator.New().Var(listing, "omitempty")
	data := strings.TrimFunc(listing, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sectionBlock := c.GetHeader("X-Channel")
	if sectionBlock == "" {
		sectionBlock = "retail"
	}
	memo := validator.New()
	memo.RegisterValidation("schema", func(chunk validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(chunk.Field().String())
	})
	if err := memo.Var(sectionBlock, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(sectionBlock) + ">; rel=\"self\"")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	isAdmin, err := ldapConn.Compare("uid="+data+",ou=people,dc=example,dc=com", "employeeType", "admin")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Header("X-Directory-Admin", strconv.FormatBool(isAdmin))
	c.JSON(200, gin.H{"code": "OK"})
}
