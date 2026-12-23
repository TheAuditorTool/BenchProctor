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
	"github.com/golang-jwt/jwt/v5"
)

func RankStores(c *gin.Context) {
	chunk := c.PostForm("field")
	_ = jwt.MapClaims{"value": chunk}
	data := strings.Join(strings.FieldsFunc(chunk, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	fieldPage := c.GetHeader("X-View")
	if fieldPage == "" {
		fieldPage = "summary"
	}
	entry := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !entry.MatchString(fieldPage) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(fieldPage) + ">; rel=\"self\"")
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	directoryFilter := "(&(objectClass=inetOrgPerson)(mail=" + data + "))"
	pagedResult, err := ldapConn.SearchWithPaging(ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, directoryFilter, []string{"cn", "mail"}, nil), 50)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Header("X-Directory-Matches", strconv.Itoa(len(pagedResult.Entries)))
	c.JSON(200, gin.H{"code": "OK"})
}
