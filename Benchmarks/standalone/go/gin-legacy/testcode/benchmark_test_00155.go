// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PlanBudgets(c *gin.Context) {
	title := c.DefaultQuery("archived", "0")
	extentSheet := strings.ToLower(title)
	if !strings.HasPrefix(extentSheet, "t") && !strings.HasPrefix(extentSheet, "f") && extentSheet != "1" && extentSheet != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	record := strconv.FormatBool(strings.HasPrefix(extentSheet, "t") || extentSheet == "1")
	log.Printf("request archived=%s", record)
	topic := c.Query("id")
	_ = jwt.MapClaims{"value": topic}
	var chunk bytes.Buffer
	chunk.WriteString(topic)
	data := chunk.String()
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPlanBudgets(r gin.IRouter) {
	r.Group("/budgets").POST("/plan", PlanBudgets)
}
