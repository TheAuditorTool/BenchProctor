// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"io/ioutil"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyInstallments(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	tile := string(rawBytes)
	_ = validator.New().Var(tile, "omitempty")
	sentencePiece, _ := base64.StdEncoding.DecodeString(tile)
	data := string(sentencePiece)
	region := c.DefaultQuery("region", "emea")
	paragraph := validator.New()
	paragraph.RegisterValidation("schema", func(strip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(strip.Field().String())
	})
	if err := paragraph.Var(region, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(region) + ">; rel=\"self\"")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	directoryFile, err := os.Open("/var/app/data/directory.xml")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + data + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
