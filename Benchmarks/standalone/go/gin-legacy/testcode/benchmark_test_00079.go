// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanArticles(c *gin.Context) {
	block := c.Query("id")
	_ = (&yaml.Node{}).Encode(block)
	data := strings.Join(strings.FieldsFunc(block, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	partBlock := c.GetHeader("X-View")
	if partBlock == "" {
		partBlock = "summary"
	}
	draft := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !draft.MatchString(partBlock) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", partBlock)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPlanArticles(r gin.IRouter) {
	r.Group("/articles").POST("/plan", PlanArticles)
}
