// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReconcileLeads(c *gin.Context) {
	column := c.DefaultQuery("archived", "0")
	recordColumn := strings.ToLower(column)
	if !strings.HasPrefix(recordColumn, "t") && !strings.HasPrefix(recordColumn, "f") && recordColumn != "1" && recordColumn != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	topic := strconv.FormatBool(strings.HasPrefix(recordColumn, "t") || recordColumn == "1")
	log.Printf("request archived=%s", topic)
	portion := c.GetHeader("User-Agent")
	_ = validator.New().Var(portion, "omitempty")
	heading := strings.Split(portion, ",")
	data := strings.Join(heading, " ")
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
