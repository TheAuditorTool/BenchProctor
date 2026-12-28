// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RankBalances(c *gin.Context) {
	topic := c.DefaultQuery("archived", "0")
	pieceLeaf := strings.ToLower(topic)
	if !strings.HasPrefix(pieceLeaf, "t") && !strings.HasPrefix(pieceLeaf, "f") && pieceLeaf != "1" && pieceLeaf != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	card := strconv.FormatBool(strings.HasPrefix(pieceLeaf, "t") || pieceLeaf == "1")
	log.Printf("request archived=%s", card)
	passage := c.GetHeader("User-Agent")
	_ = validator.New().Var(passage, "omitempty")
	columnLot := strings.Split(passage, ",")
	data := strings.Join(columnLot, " ")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
