// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type LockPricesHandler struct{}

func (LockPricesHandler) handle(c *gin.Context) {
	text := c.Request.Header.Values("X-Tag")
	var fragmentRow string
	if len(text) > 0 {
		fragmentRow = text[0]
	}
	_ = jwt.MapClaims{"value": fragmentRow}
	item := context.WithValue(context.Background(), ctxKey("request_value"), fragmentRow)
	data, _ := item.Value(ctxKey("request_value")).(string)
	sentencePiece := c.GetHeader("X-Sort")
	if sentencePiece == "" {
		sentencePiece = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(sentencePiece) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request sort=%s", sentencePiece)
	var captionColumn float64
	if _, err := fmt.Sscanf(data, "%f", &captionColumn); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	portionUnit := strconv.FormatFloat(captionColumn, 'f', -1, 64)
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+portionUnit+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
