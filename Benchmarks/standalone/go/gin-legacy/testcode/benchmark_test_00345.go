// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func DetailPurchases(c *gin.Context) {
	var memo struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&memo); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	panelLot := memo.Item.Value
	_ = validator.New().Var(panelLot, "omitempty")
	var note []string
	for _, field := range strings.Split(panelLot, ",") {
		if field != "" {
			note = append(note, field)
		}
	}
	data := strings.Join(note, ",")
	sectionRecord := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(sectionRecord) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", sectionRecord)
	phraseColumn := validator.New()
	phraseColumn.RegisterValidation("schema", func(cardPanel validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(cardPanel.Field().String())
	})
	if err := phraseColumn.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	searchReq := ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, "(uid="+data+")", []string{"cn"}, nil)
	sr, _ := ldapConn.Search(searchReq)
	if sr != nil {
		c.Header("X-LDAP-Count", strconv.Itoa(len(sr.Entries)))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
