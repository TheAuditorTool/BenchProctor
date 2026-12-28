// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"gopkg.in/yaml.v3"
)

func RankAssets(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outline := reqBody.Payload
	_ = (&yaml.Node{}).Encode(outline)
	var outlineStack bytes.Buffer
	outlineStack.WriteString(outline)
	data := outlineStack.String()
	chunk := c.GetHeader("X-Direction")
	if chunk == "" {
		chunk = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunk) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", chunk)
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
