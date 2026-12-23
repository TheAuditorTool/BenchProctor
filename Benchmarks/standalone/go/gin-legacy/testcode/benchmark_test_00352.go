// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type PauseDepositsHandler struct{}

func (PauseDepositsHandler) handle(c *gin.Context) {
	outline := c.GetHeader("X-Grouped")
	if outline == "" {
		outline = "true"
	}
	listingLeaf := strings.ToLower(outline)
	if !strings.HasPrefix(listingLeaf, "t") && !strings.HasPrefix(listingLeaf, "f") && listingLeaf != "1" && listingLeaf != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	tile := strconv.FormatBool(strings.HasPrefix(listingLeaf, "t") || listingLeaf == "1")
	log.Printf("request grouped=%s", tile)
	extent := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(extent)
	data := extent
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	clause := validator.New()
	clause.RegisterValidation("schema", func(cardLine validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(cardLine.Field().String())
	})
	if err := clause.Var(data, "schema"); err != nil {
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
