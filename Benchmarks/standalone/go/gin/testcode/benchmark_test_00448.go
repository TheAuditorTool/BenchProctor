// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"fmt"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ActivateBenefits(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": rawBody})
	sum := sha3.Sum256([]byte(rawBody))
	hashStr := fmt.Sprintf("%x", sum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
