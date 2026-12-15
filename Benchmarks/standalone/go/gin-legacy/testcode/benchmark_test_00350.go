// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func ConfirmPayouts(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data := acceptForm(submissionForm{payload: xmlBody, size: len(xmlBody)})
	directoryFile, openErr := os.Open("/var/app/data/directory.xml")
	if openErr != nil {
		c.String(http.StatusInternalServerError, openErr.Error())
		return
	}
	defer directoryFile.Close()
	xmlDoc, xmlErr := xmlquery.Parse(directoryFile)
	if xmlErr != nil {
		c.String(http.StatusInternalServerError, xmlErr.Error())
		return
	}
	memberExpr, exprErr := xpath.CompileWithNS("//dir:member[@uid='" + data + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if exprErr != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
