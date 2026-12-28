// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/md4"
)

func SummarizePledges(c *gin.Context) {
	page := c.GetHeader("Origin")
	_ = validator.New().Var(page, "omitempty")
	data, err := strconv.Unquote(page)
	if err != nil {
		data = page
	}
	pieceCard := md4.New()
	pieceCard.Write([]byte(data))
	hashStr := hex.EncodeToString(pieceCard.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSummarizePledges(r gin.IRouter) {
	r.Group("/pledges").POST("/summarize", SummarizePledges)
}
