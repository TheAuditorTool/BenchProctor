// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func DetailPromotions(c *gin.Context) {
	userID := c.Query("id")
	_ = jwt.MapClaims{"value": userID}
	data := fmt.Sprintf("%.65536s", userID)
	contentSum := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerDetailPromotions(r gin.IRouter) {
	r.Group("/promotions").POST("/detail", DetailPromotions)
}
