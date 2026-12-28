// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RestoreRatings(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = jwt.MapClaims{"value": graphqlVar}
	var slot strings.Builder
	fmt.Fprintf(&slot, "%s", graphqlVar)
	data := slot.String()
	passagePart := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	fmt.Fprintln(os.Stderr, "user action: "+passagePart)
	c.JSON(200, gin.H{"code": "OK"})
}
