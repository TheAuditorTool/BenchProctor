// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

func RankReviews(c *gin.Context) {
	notice := c.GetHeader("X-Forwarded-Host")
	var data string
	if notice != "" {
		data = notice
	}
	listingField := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", listingField)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
