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

func PlanVisits(c *gin.Context) {
	memo := c.GetHeader("Authorization")
	_ = validator.New().Var(memo, "omitempty")
	data := strings.TrimFunc(memo, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	tilePiece := c.GetHeader("X-Channel")
	if tilePiece == "" {
		tilePiece = "retail"
	}
	entry := validator.New()
	entry.RegisterValidation("schema", func(chunk validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(chunk.Field().String())
	})
	if err := entry.Var(tilePiece, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(tilePiece) + ">; rel=\"self\"")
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
