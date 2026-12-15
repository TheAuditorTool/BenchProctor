// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"gopkg.in/yaml.v3"
)

func ResumeDeposits(c *gin.Context) {
	hostValue := c.Request.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), hostValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	ldapConn, ldapErr := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if ldapErr != nil {
		c.String(http.StatusInternalServerError, ldapErr.Error())
		return
	}
	defer ldapConn.Close()
	directoryFilter := "(&(objectClass=inetOrgPerson)(mail=" + data + "))"
	pagedResult, searchErr := ldapConn.SearchWithPaging(ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, directoryFilter, []string{"cn", "mail"}, nil), 50)
	if searchErr != nil {
		c.String(http.StatusInternalServerError, searchErr.Error())
		return
	}
	c.Header("X-Directory-Matches", strconv.Itoa(len(pagedResult.Entries)))
	c.JSON(200, gin.H{"code": "OK"})
}
