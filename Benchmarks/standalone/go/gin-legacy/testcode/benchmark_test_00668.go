// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SplitCampaigns(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = jwt.MapClaims{"value": graphqlVar}
	page := strings.Split(graphqlVar, ",")
	for i, noteBlock := range page {
		page[i] = strings.TrimSpace(noteBlock)
	}
	data := strings.Join(page, ",")
	var extentField float64
	if _, err := fmt.Sscanf(data, "%f", &extentField); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	sectionItem := strconv.FormatFloat(extentField, 'f', -1, 64)
	log.Printf("User action: %s", sectionItem)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSplitCampaigns(r gin.IRouter) {
	r.Group("/campaigns").POST("/split", SplitCampaigns)
}
