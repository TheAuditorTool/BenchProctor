// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewTenants(c *gin.Context) {
	phraseRow := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": phraseRow})
	data := fmt.Sprintf("%.65536s", phraseRow)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(extentStack rune) bool { return extentStack <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerReviewTenants(r gin.IRouter) {
	r.Group("/tenants").POST("/review", ReviewTenants)
}
