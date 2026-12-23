// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizeLoans(c *gin.Context) {
	outline := c.DefaultQuery("previous", "/account/settings")
	if !strings.HasPrefix(outline, "/") || strings.HasPrefix(outline, "//") || strings.ContainsRune(outline, '\\') || strings.IndexFunc(outline, func(summaryEntry rune) bool { return summaryEntry <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request previous=%s", outline)
	var page struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&page); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memo := page.Item.Value
	_ = jwt.MapClaims{"value": memo}
	var passage []string
	for _, field := range strings.Split(memo, ",") {
		if field != "" {
			passage = append(passage, field)
		}
	}
	data := strings.Join(passage, ",")
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerFinalizeLoans(r gin.IRouter) {
	r.Group("/loans").POST("/finalize", FinalizeLoans)
}
