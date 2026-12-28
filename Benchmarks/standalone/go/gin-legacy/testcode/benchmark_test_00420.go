// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"path/filepath"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ActivatePositions(c *gin.Context) {
	passageSlip := c.GetHeader("X-Region")
	if passageSlip == "" {
		passageSlip = "emea"
	}
	listingLeaf := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !listingLeaf.MatchString(passageSlip) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", passageSlip)
	phraseColumn := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": phraseColumn}
	var data string
	if phraseColumn != "" {
		data = phraseColumn
	}
	panelLot := filepath.Join("/var/app/data", filepath.Base(data))
	ioutil.WriteFile(panelLot, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
