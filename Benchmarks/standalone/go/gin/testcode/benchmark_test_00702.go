// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type ReassignVenuesHandler struct{}

func (ReassignVenuesHandler) handle(c *gin.Context) {
	view := c.GetHeader("X-View")
	if view == "" {
		view = "summary"
	}
	outline := validator.New()
	outline.RegisterValidation("schema", func(elementLine validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(elementLine.Field().String())
	})
	if err := outline.Var(view, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", view)
	var chunkLot struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&chunkLot)
	clauseBatch := chunkLot.Variables["input"]
	data := strings.ReplaceAll(clauseBatch, "\x00", "")
	captionCard := validator.New()
	captionCard.RegisterValidation("schema", func(sheetField validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(sheetField.Field().String())
	})
	if err := captionCard.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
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
