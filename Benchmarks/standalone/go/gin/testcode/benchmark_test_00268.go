// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RestoreCollections(c *gin.Context) {
	passage := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(passage, "omitempty")
	var data string
	switch remarkBatch := strings.TrimSpace(passage); {
	case remarkBatch == "":
		data = ""
	case len(remarkBatch) > 65536:
		data = remarkBatch[:65536]
	default:
		data = remarkBatch
	}
	fieldRecord := validator.New()
	fieldRecord.RegisterValidation("schema", func(slotPiece validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(slotPiece.Field().String())
	})
	if err := fieldRecord.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
