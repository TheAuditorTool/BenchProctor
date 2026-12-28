// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type MergePackagesHandler struct{}

func (MergePackagesHandler) handle(c *gin.Context) {
	outline, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	listingPart := outline.Filename
	_, _ = bson.Marshal(bson.M{"value": listingPart})
	data := listingPart
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	excerptPage := validator.New()
	excerptPage.RegisterValidation("schema", func(chunkSlip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(chunkSlip.Field().String())
	})
	if err := excerptPage.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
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
